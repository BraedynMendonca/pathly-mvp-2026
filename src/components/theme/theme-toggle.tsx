"use client";

import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme/theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="min-w-[88px]"
    >
      {theme === "light" ? "Dark" : "Light"} mode
    </Button>
  );
}
