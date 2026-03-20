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
        "h-3 w-full overflow-hidden rounded-full bg-surface-strong",
        className,
      )}
      aria-hidden="true"
    >
      <div
        className="h-full rounded-full bg-brand transition-all duration-300"
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}
