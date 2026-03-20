import { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-12 w-full rounded-xl border border-border bg-white/95 px-4 text-sm text-text placeholder:text-muted outline-none transition-all focus:border-brand focus:ring-4 focus:ring-brand/20 dark:bg-surface/95",
        className,
      )}
      {...props}
    />
  );
}
