import {
  RoadmapPhaseTemplate,
  RoadmapTemplate,
  roadmapTemplates,
} from "@/data/roadmap-templates";
import {
  Difficulty,
  GenerateRoadmapOptions,
  Roadmap,
  RoadmapProvider,
} from "@/types/roadmap";

const normalizedGoalAliases: Record<string, string> = {
  "become a software engineer": "Become a software engineer",
  "software engineer": "Become a software engineer",
  "learn ui/ux design": "Learn UI/UX design",
  "learn ui ux design": "Learn UI/UX design",
  "learn ux design": "Learn UI/UX design",
  "master sat math": "Master SAT math",
  "sat math": "Master SAT math",
  "start a small online business": "Start a small online business",
  "start an online business": "Start a small online business",
};

const fallbackPhaseBlueprints: Omit<RoadmapPhaseTemplate, "skills" | "resources">[] = [
  {
    title: "Foundations",
    description: "Build core understanding and define a consistent learning routine.",
    duration: "3 weeks",
  },
  {
    title: "Core Skills",
    description: "Learn the highest-impact concepts and tools for your goal.",
    duration: "4 weeks",
  },
  {
    title: "Practice Projects",
    description: "Apply your knowledge through projects and measurable outputs.",
    duration: "4 weeks",
  },
  {
    title: "Advanced Application",
    description: "Push into deeper topics and real-world quality standards.",
    duration: "4 weeks",
  },
  {
    title: "Portfolio and Execution",
    description: "Package your work and prepare for real opportunities.",
    duration: "3 weeks",
  },
];

function normalizeGoal(goal: string): string {
  return goal.trim().toLowerCase().replace(/\s+/g, " ");
}

function toTitleCase(value: string): string {
  return value
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

function cloneTemplate(template: RoadmapTemplate): RoadmapTemplate {
  return {
    ...template,
    phases: template.phases.map((phase) => ({
      ...phase,
      skills: [...phase.skills],
      resources: phase.resources.map((resource) => ({ ...resource })),
    })),
  };
}

function createFallbackTemplate(rawGoal: string): RoadmapTemplate {
  const cleanedGoal = rawGoal.trim();
  const displayGoal = cleanedGoal.length > 0 ? toTitleCase(cleanedGoal) : "Your Goal";

  return {
    goal: displayGoal,
    summary: `This personalized Pathly roadmap breaks ${displayGoal} into clear stages so you can build skills, practice intentionally, and stay consistent from beginner steps to real-world outcomes.`,
    difficulty: "Intermediate",
    estimatedDuration: "4 months at 1 hour/day",
    phases: fallbackPhaseBlueprints.map((phase, index) => ({
      ...phase,
      skills: [
        `Understand the fundamentals of ${displayGoal.toLowerCase()}`,
        `Build a weekly study plan for ${displayGoal.toLowerCase()}`,
        `Complete a focused practice milestone for phase ${index + 1}`,
        "Review progress and document key learnings",
      ],
      resources: [
        {
          title: `${displayGoal} Starter Guide`,
          type: "article",
          description: `A practical introduction to begin learning ${displayGoal.toLowerCase()} without overwhelm.`,
          link: "https://example.com/starter-guide",
        },
        {
          title: `${displayGoal} Hands-On Practice`,
          type: "practice",
          description: "Structured exercises to reinforce your core skills each week.",
          link: "https://example.com/hands-on-practice",
        },
        {
          title: `${displayGoal} Milestone Project`,
          type: "project",
          description: "A practical mini-project to demonstrate your phase progress.",
          link: "https://example.com/milestone-project",
        },
      ],
    })),
  };
}

function adjustDurationForDailyMinutes(
  duration: string,
  dailyMinutes: number,
): string {
  const monthMatch = duration.match(/(\d+)\s*months?/i);

  if (!monthMatch) {
    return `${duration.split(" at ")[0]} at ${dailyMinutes} minutes/day`;
  }

  const months = Number.parseInt(monthMatch[1], 10);
  const baselineMinutes = 60;
  const multiplier = baselineMinutes / dailyMinutes;
  const adjustedMonths = Math.max(1, Math.ceil(months * multiplier));

  return `${adjustedMonths} months at ${dailyMinutes} minutes/day`;
}

function applyRefinements(
  template: RoadmapTemplate,
  options?: GenerateRoadmapOptions,
): RoadmapTemplate & { notes: string[] } {
  const refinedTemplate = cloneTemplate(template);
  const notes: string[] = [];
  const refinePrompt = options?.refinePrompt?.toLowerCase() ?? "";

  if (!refinePrompt) {
    return { ...refinedTemplate, notes };
  }

  if (
    refinePrompt.includes("30 minutes") ||
    refinePrompt.includes("half hour") ||
    refinePrompt.includes("0.5 hour")
  ) {
    refinedTemplate.estimatedDuration = adjustDurationForDailyMinutes(
      refinedTemplate.estimatedDuration,
      30,
    );
    notes.push("Timeline adjusted for a 30-minute daily schedule.");
  }

  if (
    refinePrompt.includes("beginner") ||
    refinePrompt.includes("new to this") ||
    refinePrompt.includes("no experience")
  ) {
    refinedTemplate.difficulty = "Beginner";
    refinedTemplate.summary = `This beginner-friendly plan for ${refinedTemplate.goal} prioritizes essential fundamentals, confidence-building practice, and steady progress with minimal overwhelm.`;
    refinedTemplate.phases[0].skills.unshift("Set up a simple weekly study routine");
    notes.push("Roadmap adjusted to be more beginner-friendly.");
  }

  if (
    refinePrompt.includes("free resources") ||
    refinePrompt.includes("free only") ||
    refinePrompt.includes("budget")
  ) {
    refinedTemplate.phases = refinedTemplate.phases.map((phase) => ({
      ...phase,
      resources: phase.resources.map((resource) => ({
        ...resource,
        title: resource.title.includes("(Free)")
          ? resource.title
          : `${resource.title} (Free)`,
        description: `${resource.description} Prioritize no-cost learning options.`,
        link: resource.link ?? "https://example.com/free-resource",
      })),
    }));
    notes.push("Resources tuned toward free or budget-friendly options.");
  }

  return { ...refinedTemplate, notes };
}

function createRoadmapFromTemplate(template: RoadmapTemplate): Roadmap {
  const timestamp = Date.now();
  const baseId = normalizeGoal(template.goal).replace(/[^a-z0-9]+/g, "-");

  return {
    id: `${baseId}-${timestamp}`,
    goal: template.goal,
    summary: template.summary,
    difficulty: template.difficulty,
    estimatedDuration: template.estimatedDuration,
    createdAt: new Date(timestamp).toISOString(),
    phases: template.phases.map((phase, phaseIndex) => ({
      id: `phase-${phaseIndex + 1}`,
      title: phase.title,
      description: phase.description,
      duration: phase.duration,
      skills: phase.skills.map((skill, skillIndex) => ({
        id: `phase-${phaseIndex + 1}-skill-${skillIndex + 1}`,
        title: skill,
      })),
      resources: phase.resources.map((resource, resourceIndex) => ({
        id: `phase-${phaseIndex + 1}-resource-${resourceIndex + 1}`,
        ...resource,
      })),
    })),
  };
}

function resolveTemplate(goal: string): RoadmapTemplate {
  const normalized = normalizeGoal(goal);
  const matchedGoal = normalizedGoalAliases[normalized] ?? goal;

  const exactTemplate = roadmapTemplates.find(
    (template) => normalizeGoal(template.goal) === normalizeGoal(matchedGoal),
  );

  if (exactTemplate) {
    return exactTemplate;
  }

  return createFallbackTemplate(goal);
}

export function deriveDifficultyFromGoal(goal: string): Difficulty {
  const normalized = normalizeGoal(goal);

  if (normalized.includes("master") || normalized.includes("advanced")) {
    return "Advanced";
  }

  if (normalized.includes("start") || normalized.includes("become")) {
    return "Intermediate";
  }

  return "Beginner";
}

export class MockRoadmapProvider implements RoadmapProvider {
  generateRoadmap(goal: string, options?: GenerateRoadmapOptions): Roadmap {
    const template = resolveTemplate(goal);
    const refined = applyRefinements(template, options);
    const roadmap = createRoadmapFromTemplate(refined);

    if (
      normalizeGoal(goal) !== normalizeGoal(template.goal) &&
      template.goal === toTitleCase(goal)
    ) {
      roadmap.difficulty = deriveDifficultyFromGoal(goal);
    }

    if (refined.notes.length > 0) {
      roadmap.refinementNotes = refined.notes;
    }

    return roadmap;
  }
}
