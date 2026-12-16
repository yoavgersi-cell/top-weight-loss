"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useNavPrefix, navHref } from "@/lib/nav-prefix";
import { HubLogo } from "@/components/hub-logo";
import { WEIGHT_LOSS_MIGRATED } from "@/lib/site-context";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const prefix = useNavPrefix();
  const vertical = prefix.replace(/^\//, "");

  // Nav links resolve within the current category (weight loss, etc.). On the
  // hub home there is no single category, so "Reviews / Comparisons / Guides"
  // would be ambiguous - keep that header clean (logo only), no nav links.
  const isHubRoot = prefix === "";
  const nav = isHubRoot
    ? []
    : [
        { label: "Reviews", href: navHref(prefix, "/reviews") },
        { label: "Comparisons", href: `${navHref(prefix, "/articles")}#comparisons` },
        { label: "Guides", href: navHref(prefix, "/articles") },
      ];

  return (
    <header className="border-b-2 border-[#D5D5D5] bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        {/* Brand - TopWeightLoss on the legacy domain, Treatments Hub on the hub.
            Only one is shown; the swap is driven by the data-legacy attribute.
            Once the legacy host 301s everywhere, the legacy markup is not
            rendered at all: hidden "TopWeightLoss" text and alt on every hub
            page was a stale brand signal for crawlers (Oct 14, 2026). */}
        {!WEIGHT_LOSS_MIGRATED && (
          <Link href={navHref(prefix, "/")} className="legacy-brand -my-2 flex items-center py-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="TopWeightLoss.io" className="h-[36px] sm:h-[42px] w-auto" />
          </Link>
        )}
        <Link href={navHref(prefix, "/")} className="hub-brand -my-2 items-center py-2">
          <HubLogo vertical={vertical} />
        </Link>

        {/* Desktop nav. py-1.5 gives each link a >=24px tall tap target
            (14px/21px text alone was 21px, under the WCAG 2.5.8 / Lighthouse
            touch-target minimum); gap-7 already clears the 24px horizontal
            spacing. The logo governs the header row height, so the padding
            does not change the header's height. -my-1.5 keeps vertical
            centering exact. */}
        <nav className="hidden sm:flex items-center gap-7 text-[14px] font-medium text-[#191919]">
          {nav.map((item) => (
            <Link key={item.label} href={item.href} className="-my-1.5 py-1.5 hover:text-[#0C4B75] transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger - only when there are links to show */}
        {nav.length > 0 && (
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="sm:hidden -m-2.5 p-2.5 text-[#191919]"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="h-6 w-6" strokeWidth={1.5} />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={1.5} />
            )}
          </button>
        )}
      </div>

      {/* Mobile menu */}
      {isOpen && nav.length > 0 && (
        <nav className="sm:hidden border-t border-[#E5E5E5] bg-white px-4 py-1.5">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block py-[10.5px] text-[15px] font-medium text-[#191919] hover:text-[#0C4B75]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
