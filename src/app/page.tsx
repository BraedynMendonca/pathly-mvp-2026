"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GoalInputForm } from "@/components/landing/goal-input-form";
import { AiLoadingView } from "@/components/loading/ai-loading-view";
import { Card } from "@/components/ui/card";
import { generateRoadmapFromApi } from "@/lib/api-client";
import { roadmapProvider } from "@/lib/providers";
import { upsertSavedPath } from "@/lib/storage";

const exampleGoals = [
  "Become a software engineer",
  "Learn graphic design",
  "Start a business",
  "Master SAT math",
];

export default function Home() {
  const router = useRouter();
  const [goal, setGoal] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleGenerate = async () => {
    const trimmedGoal = goal.trim();

    if (!trimmedGoal || isGenerating) {
      return;
    }

    setIsGenerating(true);
    setStatusMessage(null);

    try {
      const result = await generateRoadmapFromApi(trimmedGoal);
      upsertSavedPath(result.roadmap);

      if (result.source === "mock") {
        setStatusMessage(
          "Live AI is currently unavailable. A local fallback roadmap was generated.",
        );
      }

      router.push("/roadmap?id=" + encodeURIComponent(result.roadmap.id));
    } catch {
      const fallback = roadmapProvider.generateRoadmap(trimmedGoal);
      upsertSavedPath(fallback);
      setStatusMessage(
        "Could not reach the API. Generated a local fallback roadmap instead.",
      );
      router.push("/roadmap?id=" + encodeURIComponent(fallback.id));
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="grid gap-10 py-4 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-12">
      {isGenerating ? (
        <AiLoadingView
          mode="overlay"
          title="Designing your personalized roadmap"
          subtitle="Pathly is building phases, skills, resources, and timeline guidance for your goal."
        />
      ) : null}

      <div className="space-y-6">
        <span className="inline-flex rounded-full border border-brand/20 bg-brand-soft/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand">
          AI-powered roadmap generator
        </span>

        <div className="space-y-3">
          <h1 className="max-w-xl font-display text-4xl font-semibold tracking-tight text-text sm:text-5xl lg:text-6xl">
            Your roadmap to any goal.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Pathly creates personalized learning paths with phased skills,
            recommended resources, and realistic timelines so you always know
            what to do next.
          </p>
        </div>

        <GoalInputForm
          goal={goal}
          onGoalChange={setGoal}
          onSubmit={handleGenerate}
          examples={exampleGoals}
          isLoading={isGenerating}
        />

        {statusMessage ? (
          <p className="rounded-lg bg-surface-strong px-3 py-2 text-sm text-muted">
            {statusMessage}
          </p>
        ) : null}

        <p className="max-w-xl text-sm leading-relaxed text-muted">
          People do not fail because they lack ambition. They fail because they
          do not know what to do next. Pathly turns goals into clear action.
        </p>
      </div>

      <Card className="space-y-6 border-brand/15 bg-gradient-to-br from-surface to-surface-strong/60 p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-text">
          What you get instantly
        </h2>
        <ul className="space-y-3 text-sm text-muted">
          <li className="rounded-xl border border-border/80 bg-surface px-3 py-2 text-text/90">
            Structured phases from foundations to real-world execution
          </li>
          <li className="rounded-xl border border-border/80 bg-surface px-3 py-2 text-text/90">
            Ordered skills and topic checklists for every phase
          </li>
          <li className="rounded-xl border border-border/80 bg-surface px-3 py-2 text-text/90">
            Resource recommendations with links and descriptions
          </li>
          <li className="rounded-xl border border-border/80 bg-surface px-3 py-2 text-text/90">
            Timeline estimates and progress tracking that save locally
          </li>
        </ul>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-border/80 bg-surface px-3 py-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              typical phases
            </p>
            <p className="mt-1 text-xl font-bold text-text">4-6</p>
          </div>
          <div className="rounded-2xl border border-border/80 bg-surface px-3 py-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              generated format
            </p>
            <p className="mt-1 text-xl font-bold text-text">Structured</p>
          </div>
        </div>
      </Card>
    </section>
  );
}
