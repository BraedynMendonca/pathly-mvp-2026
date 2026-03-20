import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface RefinePanelProps {
  value: string;
  onValueChange: (value: string) => void;
  onRegenerate: () => void;
  isLoading?: boolean;
}

export function RefinePanel({
  value,
  onValueChange,
  onRegenerate,
  isLoading = false,
}: RefinePanelProps) {
  return (
    <Card className="space-y-4 border-brand/20 bg-gradient-to-r from-surface to-brand-soft/28">
      <div className="space-y-1">
        <CardTitle className="tracking-tight">Regenerate or Refine</CardTitle>
        <CardDescription>
          Add constraints like &quot;30 minutes/day&quot;,
          &quot;beginner-friendly&quot;, or &quot;free resources&quot; and
          regenerate a better-fit path.
        </CardDescription>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          placeholder="I only have 30 minutes a day"
          disabled={isLoading}
        />
        <Button
          onClick={onRegenerate}
          className="sm:min-w-[170px]"
          disabled={isLoading}
        >
          {isLoading ? "Regenerating..." : "Regenerate Path"}
        </Button>
      </div>
    </Card>
  );
}
