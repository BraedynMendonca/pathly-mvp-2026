import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Roadmap } from "@/types/roadmap";

interface GoalOverviewCardProps {
  roadmap: Roadmap;
}

export function GoalOverviewCard({ roadmap }: GoalOverviewCardProps) {
  return (
    <Card className="space-y-4 border-brand/20 bg-gradient-to-br from-surface to-brand-soft/32">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            Goal overview
          </p>
          <CardTitle className="text-2xl tracking-tight">{roadmap.goal}</CardTitle>
        </div>
        <Badge tone="brand">{roadmap.difficulty}</Badge>
      </div>
      <CardDescription className="max-w-3xl text-sm leading-relaxed text-muted">
        {roadmap.summary}
      </CardDescription>
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="rounded-xl border border-border/85 bg-surface px-3 py-2 font-medium text-text">
          Estimated duration: {roadmap.estimatedDuration}
        </span>
        <span className="rounded-xl border border-border/85 bg-surface px-3 py-2 font-medium text-text">
          {roadmap.phases.length} phases
        </span>
      </div>
    </Card>
  );
}
