import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { GoalInputForm } from "@/components/landing/goal-input-form";

describe("GoalInputForm", () => {
  it("submits and updates goal state", () => {
    const onGoalChange = vi.fn();
    const onSubmit = vi.fn();

    render(
      <GoalInputForm
        goal=""
        onGoalChange={onGoalChange}
        onSubmit={onSubmit}
        examples={["Become a software engineer"]}
      />,
    );

    fireEvent.change(screen.getByLabelText("Goal input"), {
      target: { value: "learn calculus" },
    });
    expect(onGoalChange).toHaveBeenCalledWith("learn calculus");

    fireEvent.click(screen.getByText("Generate My Path"));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("fills the input from example chips", () => {
    const onGoalChange = vi.fn();

    render(
      <GoalInputForm
        goal=""
        onGoalChange={onGoalChange}
        onSubmit={() => undefined}
        examples={["Master SAT math"]}
      />,
    );

    fireEvent.click(screen.getByText("Master SAT math"));
    expect(onGoalChange).toHaveBeenCalledWith("Master SAT math");
  });
});
