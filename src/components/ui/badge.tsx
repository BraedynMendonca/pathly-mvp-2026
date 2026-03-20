import { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "neutral" | "brand";
}

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold tracking-[0.08em] uppercase",
        tone === "brand"
          ? "border-brand/35 bg-brand-soft text-brand"
          : "border-border bg-surface-strong text-muted",
        className,
      )}
      {...props}
    />
  );
}
