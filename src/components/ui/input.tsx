import { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-12 w-full rounded-xl border border-border bg-surface px-4 text-sm text-text placeholder:text-muted/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] outline-none transition-all focus:border-brand/70 focus:ring-4 focus:ring-brand/20 dark:shadow-none",
        className,
      )}
      {...props}
    />
  );
}
