import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { RoadmapResource } from "@/types/roadmap";

interface ResourceCardProps {
  resource: RoadmapResource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <Card className="h-full space-y-2 border-border/85 bg-surface p-4">
      <div className="flex items-start justify-between gap-2">
        <CardTitle className="text-base leading-tight tracking-tight">
          {resource.title}
        </CardTitle>
        <Badge>{resource.type}</Badge>
      </div>
      <CardDescription className="text-sm leading-relaxed">
        {resource.description}
      </CardDescription>
      {resource.link ? (
        <a
          href={resource.link}
          target="_blank"
          rel="noreferrer"
          className="inline-flex text-sm font-semibold text-brand transition hover:text-brand-strong"
        >
          Visit resource
        </a>
      ) : (
        <p className="text-xs text-muted">Link can be added later.</p>
      )}
    </Card>
  );
}
