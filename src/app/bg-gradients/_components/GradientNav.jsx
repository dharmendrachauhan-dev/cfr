"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ROUTES = [
  { href: "/bg-gradients", label: "Side Glow (Ref)" },
  { href: "/bg-gradients/linear", label: "Linear Navy" },
  { href: "/bg-gradients/navy-amber", label: "Navy + Amber" },
];

export function GradientNav() {
  const pathname = usePathname();

  return (
    <header className="w-full border-b border-background/10">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-9 items-center rounded-lg border border-background/15 bg-background/5 px-3 py-1.5 text-sm font-medium text-background/85 transition-colors hover:border-background/30 hover:bg-background/10 hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            &larr; Home
          </Link>
          <span className="hidden text-sm font-semibold tracking-tight text-background/90 sm:inline">
            BG Gradient Lab
          </span>
        </div>

        <nav
          aria-label="Gradient variants"
          className="flex flex-wrap items-center gap-2"
        >
          {ROUTES.map((route) => {
            const isActive = pathname === route.href;
            return (
              <Link
                key={route.href}
                href={route.href}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "inline-flex min-h-9 items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  isActive
                    ? "border-primary bg-primary text-foreground"
                    : "border-background/15 bg-background/5 text-background/80 hover:border-primary/50 hover:text-background",
                ].join(" ")}
              >
                {route.label}
              </Link>
            );
          })}
          <Link
            href="/all-ui-components"
            className="inline-flex min-h-9 items-center rounded-full border border-background/15 px-3.5 py-1.5 text-xs font-medium text-background/70 transition-colors hover:border-background/35 hover:text-background sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            UI Components
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default GradientNav;
