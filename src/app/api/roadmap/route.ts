import { NextRequest, NextResponse } from "next/server";
import { roadmapProvider } from "@/lib/providers";
import { Difficulty, ResourceType, Roadmap } from "@/types/roadmap";

export const runtime = "nodejs";

const HACKCLUB_API_URL = "https://ai.hackclub.com/proxy/v1/chat/completions";
const HACKCLUB_MODEL = "openai/gpt-5-mini";

interface HackClubResponse {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
}

interface ChatMessage {
  role: "system" | "user";
  content: string;
}

function toSlug(value: string): string {
  const slug = value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return slug.replace(/^-+|-+$/g, "") || "goal";
}

function normalizeDifficulty(value: unknown): Difficulty {
  if (typeof value !== "string") {
    return "Intermediate";
  }

  const normalized = value.trim().toLowerCase();
  if (normalized === "beginner") {
    return "Beginner";
  }
  if (normalized === "advanced") {
    return "Advanced";
  }
  return "Intermediate";
}

function normalizeResourceType(value: unknown): ResourceType {
  if (typeof value !== "string") {
    return "article";
  }

  const normalized = value.trim().toLowerCase();
  if (
    normalized === "video" ||
    normalized === "article" ||
    normalized === "course" ||
    normalized === "practice" ||
    normalized === "project"
  ) {
    return normalized;
  }

  return "article";
}

function safeString(value: unknown, fallback: string): string {
  if (typeof value !== "string") {
    return fallback;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

function extractJsonObject(rawContent: string): unknown {
  const trimmed = rawContent.trim();
  const withoutCodeFences = trimmed
    .replace(/^```(?:json)?/i, "")
    .replace(/```$/i, "")
    .trim();

  const start = withoutCodeFences.indexOf("{");
  const end = withoutCodeFences.lastIndexOf("}");

  if (start === -1 || end === -1 || end <= start) {
    throw new Error("AI response did not contain a valid JSON object.");
  }

  return JSON.parse(withoutCodeFences.slice(start, end + 1));
}

async function requestHackClubCompletion(
  apiKey: string,
  messages: ChatMessage[],
  maxTokens: number,
  timeoutMs: number,
): Promise<string> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  const response = await fetch(HACKCLUB_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: HACKCLUB_MODEL,
      max_tokens: maxTokens,
      response_format: { type: "json_object" },
      messages,
    }),
    signal: controller.signal,
  }).finally(() => clearTimeout(timeout));

  if (!response.ok) {
    throw new Error(`Hack Club API request failed: ${response.status}`);
  }

  const data = (await response.json()) as HackClubResponse;
  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error("Hack Club API did not return completion content.");
  }

  return content;
}

async function parseAiPayloadWithRepair(
  apiKey: string,
  rawContent: string,
): Promise<unknown> {
  try {
    return extractJsonObject(rawContent);
  } catch {
    const repaired = await requestHackClubCompletion(
      apiKey,
      [
        {
          role: "system",
          content:
            "You repair malformed JSON. Return only valid JSON, with no markdown fences and no commentary.",
        },
        {
          role: "user",
          content:
            "Fix this malformed JSON into valid JSON without changing meaning:\n\n" +
            rawContent,
        },
      ],
      1800,
      25000,
    );

    return extractJsonObject(repaired);
  }
}

function buildRoadmapFromAiPayload(
  goal: string,
  refinePrompt: string | undefined,
  payload: unknown,
): Roadmap {
  if (!payload || typeof payload !== "object") {
    throw new Error("AI payload was not an object.");
  }

  const parsed = payload as {
    summary?: unknown;
    difficulty?: unknown;
    estimatedDuration?: unknown;
    phases?: Array<{
      title?: unknown;
      description?: unknown;
      duration?: unknown;
      skills?: unknown[];
      resources?: Array<{
        title?: unknown;
        type?: unknown;
        description?: unknown;
        link?: unknown;
      }>;
    }>;
  };

  const phases = Array.isArray(parsed.phases) ? parsed.phases.slice(0, 6) : [];
  if (phases.length === 0) {
    throw new Error("AI payload did not include any phases.");
  }

  const timestamp = Date.now();
  const roadmapId = `${toSlug(goal)}-${timestamp}`;
  const refinementNotes =
    refinePrompt && refinePrompt.trim().length > 0
      ? [`Refinement applied: ${refinePrompt.trim()}`]
      : undefined;

  const mappedAiPhases = phases.map((phase, phaseIndex) => {
    const skills = Array.isArray(phase.skills) ? phase.skills : [];
    const resources = Array.isArray(phase.resources) ? phase.resources : [];

    return {
      id: `phase-${phaseIndex + 1}`,
      title: safeString(phase.title, `Phase ${phaseIndex + 1}`),
      description: safeString(
        phase.description,
        "Build practical progress in this phase.",
      ),
      duration: safeString(phase.duration, "3 weeks"),
      skills: skills.slice(0, 8).map((skill, skillIndex) => ({
        id: `phase-${phaseIndex + 1}-skill-${skillIndex + 1}`,
        title: safeString(skill, `Skill ${skillIndex + 1}`),
      })),
      resources: resources.slice(0, 6).map((resource, resourceIndex) => ({
        id: `phase-${phaseIndex + 1}-resource-${resourceIndex + 1}`,
        title: safeString(resource.title, `Resource ${resourceIndex + 1}`),
        type: normalizeResourceType(resource.type),
        description: safeString(
          resource.description,
          "Helpful resource to support this phase.",
        ),
        link:
          typeof resource.link === "string" && resource.link.trim().length > 0
            ? resource.link.trim()
            : undefined,
      })),
    };
  });

  const fallbackForFill = roadmapProvider.generateRoadmap(goal, {
    refinePrompt,
  });

  const filledPhases = [...mappedAiPhases];
  if (filledPhases.length < 4) {
    const needed = 4 - filledPhases.length;
    const fallbackPhases = fallbackForFill.phases.slice(0, needed);
    fallbackPhases.forEach((phase, index) => {
      const nextIndex = filledPhases.length + index + 1;
      filledPhases.push({
        ...phase,
        id: `phase-${nextIndex}`,
        skills: phase.skills.map((skill, skillIndex) => ({
          ...skill,
          id: `phase-${nextIndex}-skill-${skillIndex + 1}`,
        })),
        resources: phase.resources.map((resource, resourceIndex) => ({
          ...resource,
          id: `phase-${nextIndex}-resource-${resourceIndex + 1}`,
          link: resource.link,
        })),
      });
    });
  }

  return {
    id: roadmapId,
    goal: safeString(goal, "Your Goal"),
    summary: safeString(
      parsed.summary,
      `A personalized roadmap for ${goal} with phased milestones and practical resources.`,
    ),
    difficulty: normalizeDifficulty(parsed.difficulty),
    estimatedDuration: safeString(
      parsed.estimatedDuration,
      "4 months at 1 hour/day",
    ),
    createdAt: new Date(timestamp).toISOString(),
    refinementNotes,
    phases: filledPhases.slice(0, 6),
  };
}

async function generateWithHackClubAi(
  goal: string,
  refinePrompt?: string,
): Promise<Roadmap> {
  const apiKey = process.env.HACKCLUB_API_KEY;
  if (!apiKey) {
    throw new Error("Missing HACKCLUB_API_KEY environment variable.");
  }

  const content = await requestHackClubCompletion(
    apiKey,
    [
      {
        role: "system",
        content:
          "You are Pathly AI. Return only valid JSON for a personalized roadmap. No markdown, no code fences. JSON schema: {\"summary\": string, \"difficulty\": \"Beginner\"|\"Intermediate\"|\"Advanced\", \"estimatedDuration\": string, \"phases\": [{\"title\": string, \"description\": string, \"duration\": string, \"skills\": string[], \"resources\": [{\"title\": string, \"type\": \"video\"|\"article\"|\"course\"|\"practice\"|\"project\", \"description\": string, \"link\": string}]}]}. Include 4-6 phases and realistic, beginner-accessible sequencing.",
      },
      {
        role: "user",
        content: `Goal: ${goal}\n${
          refinePrompt?.trim()
            ? `Refinement constraints: ${refinePrompt.trim()}`
            : "Refinement constraints: none"
        }`,
      },
    ],
    2200,
    65000,
  );

  const parsed = await parseAiPayloadWithRepair(apiKey, content);
  return buildRoadmapFromAiPayload(goal, refinePrompt, parsed);
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as {
    goal?: string;
    refinePrompt?: string;
  };

  const goal = body.goal?.trim() ?? "";
  const refinePrompt = body.refinePrompt?.trim();

  if (!goal) {
    return NextResponse.json(
      { error: "Goal is required." },
      { status: 400 },
    );
  }

  try {
    const roadmap = await generateWithHackClubAi(goal, refinePrompt);
    return NextResponse.json({ roadmap, source: "ai" });
  } catch (error) {
    const fallbackRoadmap = roadmapProvider.generateRoadmap(goal, {
      refinePrompt,
    });
    fallbackRoadmap.refinementNotes = [
      ...(fallbackRoadmap.refinementNotes ?? []),
      "Live AI unavailable. Generated with local fallback model.",
    ];

    return NextResponse.json(
      {
        roadmap: fallbackRoadmap,
        source: "mock",
        error: error instanceof Error ? error.message : "Unknown API error",
      },
      { status: 200 },
    );
  }
}
