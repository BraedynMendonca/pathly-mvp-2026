import { cn } from "@/lib/cn";

interface ProgressBarProps {
  value: number;
  className?: string;
}

export function ProgressBar({ value, className }: ProgressBarProps) {
  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div
      className={cn(
        "h-3 w-full overflow-hidden rounded-full border border-border/70 bg-surface-strong/85",
        className,
      )}
      aria-hidden="true"
    >
      <div
        className="h-full rounded-full bg-gradient-to-r from-brand to-highlight transition-all duration-500"
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}
