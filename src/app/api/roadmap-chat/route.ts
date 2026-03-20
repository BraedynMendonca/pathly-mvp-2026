import { NextRequest, NextResponse } from "next/server";
import { Roadmap } from "@/types/roadmap";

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

interface ChatHistoryItem {
  role: "user" | "assistant";
  content: string;
}

interface ChatResponsePayload {
  answer: string;
  phaseIds: string[];
  showResources: boolean;
  source: "ai" | "mock";
  error?: string;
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

function wantsResources(question: string): boolean {
  return /(resource|resources|materials|links?|courses?|videos?|articles?|practice)/i.test(
    question,
  );
}

function matchPhaseIdsFromQuestion(question: string, roadmap: Roadmap): string[] {
  const lowerQuestion = question.toLowerCase();
  const phaseIds = new Set<string>();

  const phaseNumberMatch = lowerQuestion.match(/phase\s*(\d+)/i);
  if (phaseNumberMatch) {
    const index = Number.parseInt(phaseNumberMatch[1], 10) - 1;
    const phase = roadmap.phases[index];
    if (phase) {
      phaseIds.add(phase.id);
    }
  }

  roadmap.phases.forEach((phase) => {
    const titleWords = phase.title.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = titleWords.filter(
      (word) => word.length >= 4 && lowerQuestion.includes(word),
    ).length;

    if (hits >= 1 || lowerQuestion.includes(phase.title.toLowerCase())) {
      phaseIds.add(phase.id);
    }
  });

  return [...phaseIds];
}

function buildFallbackChat(
  question: string,
  roadmap: Roadmap,
  history: ChatHistoryItem[],
  errorMessage?: string,
): ChatResponsePayload {
  const phaseIds = matchPhaseIdsFromQuestion(question, roadmap);
  const showResourceList = wantsResources(question);

  let answer = "I can help break this down further.";
  if (phaseIds.length > 0) {
    const phaseTitles = roadmap.phases
      .filter((phase) => phaseIds.includes(phase.id))
      .map((phase) => phase.title)
      .join(", ");
    answer = `Here is a clearer breakdown for ${phaseTitles}. Focus on one small milestone this week, then move to the next skill in order.`;
  } else if (history.length > 0) {
    answer =
      "Based on your roadmap, focus on the current phase first, complete 1-2 skills, then check progress before jumping ahead.";
  }

  if (showResourceList) {
    answer +=
      " I also attached relevant resources below so you can start immediately.";
  }

  return {
    answer,
    phaseIds,
    showResources: showResourceList,
    source: "mock",
    error: errorMessage,
  };
}

async function askHackClubChat(
  roadmap: Roadmap,
  question: string,
  history: ChatHistoryItem[],
): Promise<ChatResponsePayload> {
  const apiKey = process.env.HACKCLUB_API_KEY;
  if (!apiKey) {
    throw new Error("Missing HACKCLUB_API_KEY environment variable.");
  }

  const compactRoadmap = {
    goal: roadmap.goal,
    summary: roadmap.summary,
    phases: roadmap.phases.map((phase, index) => ({
      id: phase.id,
      index: index + 1,
      title: phase.title,
      description: phase.description,
      duration: phase.duration,
      skills: phase.skills.map((skill) => skill.title),
      resources: phase.resources.map((resource) => ({
        title: resource.title,
        type: resource.type,
        description: resource.description,
        link: resource.link,
      })),
    })),
  };

  const recentHistory = history.slice(-6);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  const response = await fetch(HACKCLUB_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: HACKCLUB_MODEL,
      max_tokens: 900,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You are Pathly Coach. Help users understand roadmap phases and next actions. Return JSON only: {\"answer\": string, \"phaseIds\": string[], \"showResources\": boolean}. phaseIds must be IDs from the provided roadmap. Set showResources true only if user asks for resources, links, or learning materials.",
        },
        {
          role: "user",
          content: JSON.stringify({
            roadmap: compactRoadmap,
            history: recentHistory,
            question,
          }),
        },
      ],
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

  const parsed = extractJsonObject(content) as {
    answer?: unknown;
    phaseIds?: unknown;
    showResources?: unknown;
  };

  const validPhaseIds = new Set(roadmap.phases.map((phase) => phase.id));
  const aiPhaseIds = Array.isArray(parsed.phaseIds)
    ? parsed.phaseIds
        .filter((id): id is string => typeof id === "string")
        .filter((id) => validPhaseIds.has(id))
    : [];

  const fallbackMatches = matchPhaseIdsFromQuestion(question, roadmap);

  return {
    answer:
      typeof parsed.answer === "string" && parsed.answer.trim().length > 0
        ? parsed.answer.trim()
        : "Here is a deeper explanation of your roadmap step and what to focus on next.",
    phaseIds: aiPhaseIds.length > 0 ? aiPhaseIds : fallbackMatches,
    showResources:
      typeof parsed.showResources === "boolean"
        ? parsed.showResources
        : wantsResources(question),
    source: "ai",
  };
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as {
    roadmap?: Roadmap;
    question?: string;
    history?: ChatHistoryItem[];
  };

  const roadmap = body.roadmap;
  const question = body.question?.trim() ?? "";
  const history = Array.isArray(body.history) ? body.history : [];

  if (!roadmap || !question) {
    return NextResponse.json(
      { error: "Roadmap and question are required." },
      { status: 400 },
    );
  }

  try {
    const payload = await askHackClubChat(roadmap, question, history);
    return NextResponse.json(payload);
  } catch (error) {
    const payload = buildFallbackChat(
      question,
      roadmap,
      history,
      error instanceof Error ? error.message : "Unknown API error",
    );
    return NextResponse.json(payload);
  }
}
