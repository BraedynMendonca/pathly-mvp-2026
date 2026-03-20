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
    <header className="sticky top-0 z-40 border-b border-border/70 bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/pathly-logo.svg"
            alt="Pathly logo"
            width={36}
            height={36}
            className="rounded-xl shadow-[0_12px_24px_-12px_rgba(0,113,227,0.75)]"
            priority
          />
          <div>
            <p className="font-display text-base font-semibold text-text">Pathly</p>
            <p className="text-xs text-muted">AI learning roadmaps</p>
          </div>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav className="hidden items-center gap-1.5 sm:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-xl border border-transparent px-3 py-2 text-sm font-medium text-muted transition hover:border-border hover:bg-surface-strong hover:text-text",
                  pathname === item.href &&
                    "border-brand/30 bg-brand-soft/70 text-text",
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
