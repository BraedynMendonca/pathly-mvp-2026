import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-brand to-brand-strong text-brand-contrast shadow-[0_20px_35px_-20px_rgba(10,102,209,0.9)] hover:brightness-110 hover:shadow-[0_24px_40px_-22px_rgba(10,102,209,0.95)] focus-visible:ring-brand/35",
  secondary:
    "border border-border bg-surface text-text shadow-[0_8px_25px_-20px_rgba(14,24,44,0.65)] hover:border-brand/45 hover:bg-surface-strong focus-visible:ring-brand/20",
  ghost:
    "text-text hover:bg-surface-strong/90 hover:text-text focus-visible:ring-brand/20",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-semibold tracking-[0.01em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-60",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
