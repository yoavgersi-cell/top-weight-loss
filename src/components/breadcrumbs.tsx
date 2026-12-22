import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  /** "dark" tints the trail for a dark hero background. */
  theme?: "light" | "dark";
}

export function Breadcrumbs({ items, theme = "light" }: BreadcrumbsProps) {
  const dark = theme === "dark";
  return (
    <nav aria-label="Breadcrumb" className={`mb-2.5 flex items-center gap-1.5 text-[12px] sm:mb-6 sm:text-[13px] ${dark ? "text-white/70" : "text-gray-600"}`}>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRight className="h-3 w-3 shrink-0" strokeWidth={1.5} />}
          {item.href ? (
            <Link href={item.href} className={`-my-1.5 py-1.5 transition-colors ${dark ? "hover:text-white" : "hover:text-[#0C4B75]"}`}>
              {item.label}
            </Link>
          ) : (
            <span className={`truncate max-w-[170px] sm:max-w-[250px] ${dark ? "text-white/90" : "text-gray-600"}`}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
