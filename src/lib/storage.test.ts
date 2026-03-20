import { beforeEach, describe, expect, it } from "vitest";
import {
  calculatePercentComplete,
  getCompletedSkillIds,
  getProgressState,
  getSavedPathById,
  getSavedPaths,
  saveThemePreference,
  setCompletedSkillIds,
  toggleSkillCompletion,
  upsertSavedPath,
} from "@/lib/storage";
import { Roadmap } from "@/types/roadmap";

function createRoadmapFixture(id: string, goal: string): Roadmap {
  return {
    id,
    goal,
    summary: "fixture summary",
    difficulty: "Beginner",
    estimatedDuration: "2 months at 1 hour/day",
    createdAt: new Date().toISOString(),
    phases: [
      {
        id: "phase-1",
        title: "Foundations",
        description: "Learn basics",
        duration: "2 weeks",
        skills: [
          { id: "skill-1", title: "skill one" },
          { id: "skill-2", title: "skill two" },
        ],
        resources: [],
      },
    ],
  };
}

describe("storage helpers", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("stores and retrieves saved paths", () => {
    const roadmap = createRoadmapFixture("path-1", "Learn Testing");
    upsertSavedPath(roadmap);

    const paths = getSavedPaths();
    expect(paths).toHaveLength(1);
    expect(paths[0].goal).toBe("Learn Testing");
    expect(getSavedPathById("path-1")?.roadmap.goal).toBe("Learn Testing");
  });

  it("persists progress state and toggles skill completion", () => {
    setCompletedSkillIds("path-1", ["skill-1"]);
    expect(getProgressState()["path-1"]).toEqual(["skill-1"]);

    const afterAdd = toggleSkillCompletion("path-1", "skill-2");
    expect(afterAdd).toEqual(["skill-1", "skill-2"]);

    const afterRemove = toggleSkillCompletion("path-1", "skill-1");
    expect(afterRemove).toEqual(["skill-2"]);
    expect(getCompletedSkillIds("path-1")).toEqual(["skill-2"]);
  });

  it("calculates percent completion safely", () => {
    expect(calculatePercentComplete(0, 0)).toBe(0);
    expect(calculatePercentComplete(10, 5)).toBe(50);
    expect(calculatePercentComplete(3, 2)).toBe(67);
  });

  it("persists theme preference", () => {
    saveThemePreference("dark");
    expect(window.localStorage.getItem("pathly.theme.v1")).toBe("dark");
  });
});
