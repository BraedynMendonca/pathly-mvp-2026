"use client";

import { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/cn";

interface GoalInputFormProps {
  goal: string;
  onGoalChange: (value: string) => void;
  onSubmit: () => void;
  examples: string[];
  isLoading?: boolean;
}

export function GoalInputForm({
  goal,
  onGoalChange,
  onSubmit,
  examples,
  isLoading = false,
}: GoalInputFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          value={goal}
          onChange={(event) => onGoalChange(event.target.value)}
          placeholder="Type a goal: become a software engineer, master SAT math..."
          className="h-12 flex-1"
          aria-label="Goal input"
          disabled={isLoading}
        />
        <Button
          type="submit"
          size="lg"
          className="sm:min-w-[190px]"
          disabled={isLoading}
        >
          {isLoading ? "Generating..." : "Generate My Path"}
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {examples.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => onGoalChange(example)}
            disabled={isLoading}
            className={cn(
              "rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-brand/30 hover:bg-brand-soft/50 hover:text-text disabled:cursor-not-allowed disabled:opacity-60",
              goal === example && "border-brand/60 bg-brand-soft text-brand",
            )}
          >
            {example}
          </button>
        ))}
      </div>
    </form>
  );
}
