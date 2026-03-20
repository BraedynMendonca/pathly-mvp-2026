"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { cn } from "@/lib/cn";

const navItems = [
  { href: "/", label: "Build Path" },
  { href: "/dashboard", label: "Saved Paths" },
];

export function AppHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border/75 bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/pathly-logo.svg"
            alt="Pathly logo"
            width={36}
            height={36}
            className="rounded-xl shadow-[0_14px_30px_-15px_rgba(10,102,209,0.8)]"
            priority
          />
          <div>
            <p className="font-display text-base font-semibold tracking-tight text-text">
              Pathly
            </p>
            <p className="text-xs text-muted">AI learning roadmaps</p>
          </div>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav className="hidden items-center rounded-xl border border-border bg-surface/80 p-1.5 shadow-[0_8px_18px_-15px_rgba(17,24,39,0.65)] sm:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg border border-transparent px-3 py-1.5 text-sm font-medium text-muted transition hover:border-border/80 hover:bg-surface-strong hover:text-text",
                  pathname === item.href &&
                    "border-brand/30 bg-brand-soft text-text shadow-[0_6px_14px_-12px_rgba(10,102,209,0.85)]",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
