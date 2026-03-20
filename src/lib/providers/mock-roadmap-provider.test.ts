import { describe, expect, it } from "vitest";
import { MockRoadmapProvider } from "@/lib/providers/mock-roadmap-provider";

describe("MockRoadmapProvider", () => {
  const provider = new MockRoadmapProvider();

  it("returns exact roadmap templates for required seed goals", () => {
    const goals = [
      "Become a software engineer",
      "Learn UI/UX design",
      "Master SAT math",
      "Start a small online business",
    ];

    goals.forEach((goal) => {
      const roadmap = provider.generateRoadmap(goal);
      expect(roadmap.goal).toBe(goal);
      expect(roadmap.phases.length).toBeGreaterThanOrEqual(4);
      expect(roadmap.phases.length).toBeLessThanOrEqual(6);
    });
  });

  it("builds a believable fallback roadmap for unknown goals", () => {
    const roadmap = provider.generateRoadmap("learn astrophotography");

    expect(roadmap.goal).toBe("Learn Astrophotography");
    expect(roadmap.summary.toLowerCase()).toContain("pathly roadmap");
    expect(roadmap.phases).toHaveLength(5);
    expect(roadmap.phases[0].skills.length).toBeGreaterThan(0);
  });

  it("applies refinement heuristics for schedule, beginner mode, and free resources", () => {
    const roadmap = provider.generateRoadmap("Become a software engineer", {
      refinePrompt:
        "I only have 30 minutes a day, make it beginner-friendly, and focus on free resources.",
    });

    expect(roadmap.difficulty).toBe("Beginner");
    expect(roadmap.estimatedDuration).toContain("30 minutes/day");
    expect(roadmap.refinementNotes?.length).toBeGreaterThanOrEqual(2);
    expect(
      roadmap.phases.flatMap((phase) => phase.resources).every((resource) =>
        resource.title.includes("(Free)"),
      ),
    ).toBe(true);
  });
});
