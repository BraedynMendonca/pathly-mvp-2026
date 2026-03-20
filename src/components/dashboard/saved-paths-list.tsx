import Link from "next/link";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { SavedPath } from "@/types/roadmap";
import { calculatePercentComplete, formatReadableDate } from "@/lib/storage";
import { getTotalSkillCount } from "@/lib/roadmap-helpers";

interface SavedPathsListProps {
  paths: SavedPath[];
  progressMap: Record<string, string[]>;
}

export function SavedPathsList({ paths, progressMap }: SavedPathsListProps) {
  if (paths.length === 0) {
    return (
      <Card className="space-y-3 p-8 text-center">
        <CardTitle className="text-xl">No saved paths yet</CardTitle>
        <CardDescription>
          Generate your first roadmap from the Pathly landing page.
        </CardDescription>
        <Link
          href="/"
          className="mx-auto inline-flex rounded-xl bg-gradient-to-r from-brand to-brand-strong px-4 py-2 text-sm font-semibold text-brand-contrast transition hover:brightness-110"
        >
          Build a roadmap
        </Link>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {paths.map((path) => {
        const totalSkills = getTotalSkillCount(path.roadmap);
        const completedSkills = (progressMap[path.id] ?? []).length;
        const percentComplete = calculatePercentComplete(totalSkills, completedSkills);

        return (
          <Card key={path.id} className="space-y-4 border-border/85">
            <div className="space-y-1">
              <CardTitle className="text-lg">{path.goal}</CardTitle>
              <CardDescription className="text-sm">
                {path.difficulty} | {path.estimatedDuration}
              </CardDescription>
            </div>

            <ProgressBar value={percentComplete} />
            <p className="text-sm text-muted">
              {completedSkills}/{totalSkills} skills complete | created {formatReadableDate(path.createdAt)}
            </p>

            <Link
              href={"/roadmap?id=" + path.id}
              className="inline-flex rounded-lg border border-border px-3 py-2 text-sm font-semibold text-text transition hover:border-brand/35 hover:bg-surface-strong"
            >
              Open path
            </Link>
          </Card>
        );
      })}
    </div>
  );
}
