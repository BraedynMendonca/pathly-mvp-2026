import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SkillChecklist } from "@/components/roadmap/skill-checklist";
import { RoadmapPhase } from "@/types/roadmap";

const phaseFixture: RoadmapPhase = {
  id: "phase-1",
  title: "Foundations",
  description: "desc",
  duration: "2 weeks",
  skills: [
    { id: "skill-1", title: "Understand basics" },
    { id: "skill-2", title: "Build habit" },
  ],
  resources: [],
};

describe("SkillChecklist", () => {
  it("renders skills and toggles callback on click", () => {
    const onToggle = vi.fn();

    render(
      <SkillChecklist
        phase={phaseFixture}
        completedSkillIds={["skill-1"]}
        onToggleSkill={onToggle}
      />,
    );

    expect(screen.getByText("Understand basics")).toBeInTheDocument();
    expect(screen.getByText("Build habit")).toBeInTheDocument();

    const checkboxes = screen.getAllByRole("checkbox");
    expect(checkboxes[0]).toBeChecked();
    expect(checkboxes[1]).not.toBeChecked();

    fireEvent.click(checkboxes[1]);
    expect(onToggle).toHaveBeenCalledWith("skill-2");
  });
});
