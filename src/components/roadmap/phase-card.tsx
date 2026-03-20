import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { RoadmapPhase } from "@/types/roadmap";
import { SkillChecklist } from "@/components/roadmap/skill-checklist";

interface PhaseCardProps {
  phase: RoadmapPhase;
  phaseNumber: number;
  completedSkillIds: string[];
  onToggleSkill: (skillId: string) => void;
}

export function PhaseCard({
  phase,
  phaseNumber,
  completedSkillIds,
  onToggleSkill,
}: PhaseCardProps) {
  return (
    <Card className="space-y-4 border-border/85 bg-surface">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            Phase {phaseNumber}
          </p>
          <CardTitle className="tracking-tight">{phase.title}</CardTitle>
        </div>
        <span className="rounded-full border border-border bg-surface-strong px-3 py-1 text-xs font-semibold text-text/85">
          {phase.duration}
        </span>
      </div>

      <CardDescription>{phase.description}</CardDescription>
      <SkillChecklist
        phase={phase}
        completedSkillIds={completedSkillIds}
        onToggleSkill={onToggleSkill}
      />
    </Card>
  );
}
