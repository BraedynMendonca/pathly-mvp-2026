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
    <ul className="space-y-2">
      {phase.skills.map((skill) => {
        const isChecked = completedSkillIds.includes(skill.id);

        return (
          <li key={skill.id}>
            <label className="flex cursor-pointer items-start gap-2 rounded-lg px-2 py-1.5 transition hover:bg-surface-strong">
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => onToggleSkill(skill.id)}
                className="mt-1 h-4 w-4 rounded border-border text-brand focus:ring-brand"
              />
              <span
                className={cn(
                  "text-sm text-text",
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
