"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { cn } from "@/lib/cn";

type LoadingMode = "overlay" | "page";

interface AiLoadingViewProps {
  mode?: LoadingMode;
  title: string;
  subtitle: string;
}

const statusMessages = [
  "Analyzing your goal and current constraints",
  "Sequencing learning phases from foundational to advanced",
  "Mapping resources and milestones for each phase",
  "Finalizing your personalized Pathly roadmap",
];

export function AiLoadingView({
  mode = "overlay",
  title,
  subtitle,
}: AiLoadingViewProps) {
  const [progress, setProgress] = useState(8);
  const [statusIndex, setStatusIndex] = useState(0);

  useEffect(() => {
    const progressInterval = window.setInterval(() => {
      setProgress((current) => Math.min(92, current + Math.random() * 8 + 1));
    }, 700);

    const statusInterval = window.setInterval(() => {
      setStatusIndex((current) => (current + 1) % statusMessages.length);
    }, 2200);

    return () => {
      window.clearInterval(progressInterval);
      window.clearInterval(statusInterval);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={cn(
        "relative overflow-hidden",
        mode === "overlay"
          ? "fixed inset-0 z-50 grid place-items-center bg-[#06101f]/55 p-4 backdrop-blur-sm"
          : "grid min-h-[55vh] place-items-center py-8",
      )}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="loading-orb-a absolute -left-20 top-10 h-72 w-72 rounded-full bg-brand/25 blur-3xl" />
        <div className="loading-orb-b absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-highlight/20 blur-3xl" />
      </div>

      <Card className="relative w-full max-w-xl space-y-5 border-border/70 bg-surface/92 p-6 shadow-2xl sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
          Pathly AI is working
        </p>

        <div className="space-y-2">
          <h2 className="font-display text-2xl font-semibold text-text sm:text-3xl">
            {title}
          </h2>
          <p className="text-sm leading-relaxed text-muted">{subtitle}</p>
        </div>

        <div className="rounded-xl border border-border/80 bg-surface-strong/70 px-4 py-3">
          <p className="loading-shimmer bg-gradient-to-r from-brand via-highlight to-brand bg-clip-text text-sm font-semibold text-transparent">
            {statusMessages[statusIndex]}
          </p>
          <p className="mt-1 text-xs text-muted">This can take up to 60 seconds.</p>
        </div>

        <div className="space-y-2">
          <ProgressBar value={progress} />
          <p className="text-xs font-medium text-muted">{Math.floor(progress)}% complete</p>
        </div>
      </Card>
    </div>
  );
}
