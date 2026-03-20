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
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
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
          className="sm:min-w-[195px]"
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
              "rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-brand/35 hover:bg-brand-soft hover:text-text disabled:cursor-not-allowed disabled:opacity-60",
              goal === example &&
                "border-brand/60 bg-brand-soft text-brand shadow-[0_10px_20px_-16px_rgba(10,102,209,0.85)]",
            )}
          >
            {example}
          </button>
        ))}
      </div>
    </form>
  );
}
