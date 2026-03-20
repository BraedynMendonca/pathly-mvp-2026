import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";

interface ProgressSummaryCardProps {
  totalSkills: number;
  completedSkills: number;
  percentComplete: number;
}

export function ProgressSummaryCard({
  totalSkills,
  completedSkills,
  percentComplete,
}: ProgressSummaryCardProps) {
  return (
    <Card className="space-y-4 border-highlight/25 bg-gradient-to-r from-surface to-highlight/12">
      <div className="space-y-1">
        <CardTitle className="tracking-tight">Progress Tracking</CardTitle>
        <CardDescription>
          Keep momentum by checking off each completed skill.
        </CardDescription>
      </div>

      <ProgressBar value={percentComplete} />

      <p className="text-sm font-medium text-text">
        {completedSkills} of {totalSkills} skills completed ({percentComplete}%)
      </p>
    </Card>
  );
}
