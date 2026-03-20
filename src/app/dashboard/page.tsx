"use client";

import { useMemo } from "react";
import { SavedPathsList } from "@/components/dashboard/saved-paths-list";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { getProgressState, getSavedPaths } from "@/lib/storage";

export default function DashboardPage() {
  const paths = useMemo(
    () => getSavedPaths().sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)),
    [],
  );
  const progressMap = useMemo(() => getProgressState(), []);

  return (
    <section className="space-y-6 py-2">
      <Card className="space-y-2 border-brand/15 bg-gradient-to-r from-surface to-brand-soft/25">
        <CardTitle className="text-2xl tracking-tight">Saved Roadmaps</CardTitle>
        <CardDescription>
          Track your generated goals, monitor progress, and jump back into any
          roadmap instantly.
        </CardDescription>
      </Card>

      <SavedPathsList paths={paths} progressMap={progressMap} />
    </section>
  );
}
