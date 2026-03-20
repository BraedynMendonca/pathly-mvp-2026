"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { RoadmapChatbot } from "@/components/chat/roadmap-chatbot";
import { AiLoadingView } from "@/components/loading/ai-loading-view";
import { GoalOverviewCard } from "@/components/roadmap/goal-overview-card";
import { PhaseCard } from "@/components/roadmap/phase-card";
import { ProgressSummaryCard } from "@/components/roadmap/progress-summary-card";
import { RefinePanel } from "@/components/roadmap/refine-panel";
import { ResourcesSection } from "@/components/roadmap/resources-section";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { generateRoadmapFromApi } from "@/lib/api-client";
import { roadmapProvider } from "@/lib/providers";
import { getAllSkillIds } from "@/lib/roadmap-helpers";
import {
  calculatePercentComplete,
  getCompletedSkillIds,
  getSavedPathById,
  setCompletedSkillIds,
  toggleSkillCompletion,
  upsertSavedPath,
} from "@/lib/storage";

export default function RoadmapPage() {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-[50vh] place-content-center text-sm font-medium text-muted">
          Building your roadmap...
        </div>
      }
    >
      <RoadmapContent />
    </Suspense>
  );
}

function RoadmapContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [refinePrompt, setRefinePrompt] = useState("");
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [progressVersion, setProgressVersion] = useState(0);
  void progressVersion;

  const roadmapId = searchParams.get("id");
  const goal = searchParams.get("goal");

  const roadmap = useMemo(() => {
    if (roadmapId) {
      const savedPath = getSavedPathById(roadmapId);
      return savedPath?.roadmap ?? null;
    }

    return null;
  }, [roadmapId]);

  useEffect(() => {
    if (!goal || roadmapId) {
      return;
    }

    let isActive = true;

    const generate = async () => {
      try {
        const result = await generateRoadmapFromApi(goal);
        if (!isActive) {
          return;
        }
        upsertSavedPath(result.roadmap);
        router.replace("/roadmap?id=" + encodeURIComponent(result.roadmap.id));
      } catch {
        if (!isActive) {
          return;
        }
        const fallback = roadmapProvider.generateRoadmap(goal);
        upsertSavedPath(fallback);
        router.replace("/roadmap?id=" + encodeURIComponent(fallback.id));
      }
    };

    void generate();
    return () => {
      isActive = false;
    };
  }, [goal, roadmapId, router]);

  const allSkillIds = useMemo(
    () => (roadmap ? getAllSkillIds(roadmap) : []),
    [roadmap],
  );
  const completedSkillIds = roadmap
    ? getCompletedSkillIds(roadmap.id).filter((id) => allSkillIds.includes(id))
    : [];

  const totalSkills = allSkillIds.length;
  const completedCount = completedSkillIds.filter((id) =>
    allSkillIds.includes(id),
  ).length;
  const percentComplete = calculatePercentComplete(totalSkills, completedCount);

  const handleToggleSkill = (skillId: string) => {
    if (!roadmap) {
      return;
    }

    toggleSkillCompletion(roadmap.id, skillId);
    setProgressVersion((version) => version + 1);
  };

  const handleRegenerate = async () => {
    if (!roadmap || isRegenerating) {
      return;
    }

    setIsRegenerating(true);
    setStatusMessage(null);

    try {
      const result = await generateRoadmapFromApi(roadmap.goal, refinePrompt);
      upsertSavedPath(result.roadmap);
      setCompletedSkillIds(result.roadmap.id, []);
      setProgressVersion((version) => version + 1);

      if (result.source === "mock") {
        setStatusMessage(
          "Live AI was unavailable. Regenerated with local fallback logic.",
        );
      }

      router.replace("/roadmap?id=" + encodeURIComponent(result.roadmap.id));
    } catch {
      const fallback = roadmapProvider.generateRoadmap(roadmap.goal, {
        refinePrompt,
      });
      upsertSavedPath(fallback);
      setCompletedSkillIds(fallback.id, []);
      setProgressVersion((version) => version + 1);
      setStatusMessage(
        "Could not reach the API. Regenerated with local fallback logic.",
      );
      router.replace("/roadmap?id=" + encodeURIComponent(fallback.id));
    } finally {
      setIsRegenerating(false);
    }
  };

  if (!roadmap && goal && !roadmapId) {
    return (
      <AiLoadingView
        mode="page"
        title="Generating your Pathly roadmap"
        subtitle="We are turning your goal into phased milestones with practical resources."
      />
    );
  }

  if (!roadmap) {
    return (
      <Card className="mx-auto mt-10 max-w-xl space-y-3 p-8 text-center">
        <CardTitle>Roadmap not found</CardTitle>
        <CardDescription>
          Generate a new path from the landing page to get started.
        </CardDescription>
        <Link
          href="/"
          className="mx-auto inline-flex rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-brand-contrast transition hover:bg-brand-strong"
        >
          Go to home
        </Link>
      </Card>
    );
  }

  return (
    <section className="space-y-6 pb-20">
      {isRegenerating ? (
        <AiLoadingView
          mode="overlay"
          title="Regenerating your roadmap"
          subtitle="Applying your constraints and rebuilding an improved path."
        />
      ) : null}

      <GoalOverviewCard roadmap={roadmap} />

      {roadmap.refinementNotes && roadmap.refinementNotes.length > 0 ? (
        <Card className="space-y-2 border-brand/20 bg-brand-soft/55">
          <CardTitle className="text-base">Refinement updates</CardTitle>
          <ul className="space-y-1 text-sm text-muted">
            {roadmap.refinementNotes.map((note) => (
              <li key={note} className="flex gap-2">
                <span className="mt-0.5 text-brand">•</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}

      {statusMessage ? (
        <Card className="space-y-2 bg-surface-strong/80">
          <CardTitle className="text-base">Generation status</CardTitle>
          <CardDescription>{statusMessage}</CardDescription>
        </Card>
      ) : null}

      <ProgressSummaryCard
        totalSkills={totalSkills}
        completedSkills={completedCount}
        percentComplete={percentComplete}
      />

      <RefinePanel
        value={refinePrompt}
        onValueChange={setRefinePrompt}
        onRegenerate={handleRegenerate}
        isLoading={isRegenerating}
      />

      <RoadmapChatbot roadmap={roadmap} />

      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-text">
            Roadmap Phases
          </h2>
          <p className="text-sm text-muted">
            Follow these phases in order and check off each completed skill.
          </p>
        </div>

        <div className="space-y-4">
          {roadmap.phases.map((phase, index) => (
            <PhaseCard
              key={phase.id}
              phase={phase}
              phaseNumber={index + 1}
              completedSkillIds={completedSkillIds}
              onToggleSkill={handleToggleSkill}
            />
          ))}
        </div>
      </section>

      <ResourcesSection roadmap={roadmap} />
    </section>
  );
}
