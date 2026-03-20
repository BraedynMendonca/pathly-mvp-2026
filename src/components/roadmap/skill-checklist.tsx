import { RoadmapPhase } from "@/types/roadmap";
import { cn } from "@/lib/cn";

interface SkillChecklistProps {
  phase: RoadmapPhase;
  completedSkillIds: string[];
  onToggleSkill: (skillId: string) => void;
}

export function SkillChecklist({
  phase,
  completedSkillIds,
  onToggleSkill,
}: SkillChecklistProps) {
  return (
    <ul className="space-y-2.5">
      {phase.skills.map((skill) => {
        const isChecked = completedSkillIds.includes(skill.id);

        return (
          <li key={skill.id}>
            <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-transparent px-2.5 py-2 transition hover:border-border/70 hover:bg-surface-strong/70">
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => onToggleSkill(skill.id)}
                className="mt-1 h-4 w-4 rounded border-border text-brand focus:ring-brand"
              />
              <span
                className={cn(
                  "text-sm leading-relaxed text-text",
                  isChecked && "text-muted line-through",
                )}
              >
                {skill.title}
              </span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}
