"use client";

// ───── GLP-1 Price & Trust Index: sticky section nav ─────
// A thin sticky bar under the hero that jumps to each section and highlights
// the one in view. Desktop: a centered row. Mobile: a horizontally scrollable
// strip (no wrap, no vertical growth). Pure navigation - it renders nothing
// that is not a link to an anchor already on the page, and every target id is
// preserved from the pre-redesign page so inbound deep links keep working.

import { useEffect, useState } from "react";

export type NavItem = { id: string; label: string };

export function Glp1IndexNav({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const targets = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;
    // A section counts as "current" when its heading sits in a thin band just
    // below the sticky bar (~56px to ~25% of the viewport). This keeps the
    // active item in step with anchor jumps (which land a heading near the top)
    // and with free scrolling, while leaving the active item unchanged when a
    // long section's heading has scrolled off the top.
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-56px 0px -75% 0px", threshold: 0 },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80"
    >
      <div className="mx-auto max-w-[1040px] px-2 sm:px-6">
        <ul className="flex items-center gap-1 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-0.5">
          {items.map((it) => {
            const on = active === it.id;
            return (
              <li key={it.id} className="shrink-0">
                <a
                  href={`#${it.id}`}
                  aria-current={on ? "true" : undefined}
                  className={`relative block whitespace-nowrap px-3 py-3 text-[13px] font-semibold transition-colors sm:px-4 ${
                    on ? "text-[#0C4B75]" : "text-gray-500 hover:text-[#191919]"
                  }`}
                >
                  {it.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-2 bottom-0 h-[2.5px] rounded-full bg-[#3B7CE0] transition-opacity ${on ? "opacity-100" : "opacity-0"}`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
