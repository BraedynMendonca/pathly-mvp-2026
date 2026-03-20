import { ResourceCard } from "@/components/roadmap/resource-card";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Roadmap } from "@/types/roadmap";

interface ResourcesSectionProps {
  roadmap: Roadmap;
}

export function ResourcesSection({ roadmap }: ResourcesSectionProps) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-text">
          Resources
        </h2>
        <p className="text-sm text-muted">
          Curated learning materials for each roadmap phase.
        </p>
      </div>

      <div className="space-y-4">
        {roadmap.phases.map((phase) => (
          <Card key={phase.id} className="space-y-4 border-border/85">
            <div>
              <CardTitle className="text-lg">{phase.title}</CardTitle>
              <CardDescription>{phase.description}</CardDescription>
            </div>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {phase.resources.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
