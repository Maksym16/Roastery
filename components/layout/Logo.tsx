import Link from "next/link";
import { cn } from "@/lib/utils";

/** PLACEHOLDER mark — swap the SVG for the real logo when available. */
export default function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label="The Roastery — home">
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0 transition-transform duration-700 ease-out-expo group-hover:rotate-[24deg]" aria-hidden>
        <circle cx="16" cy="16" r="16" className={tone === "light" ? "fill-cream" : "fill-espresso"} />
        <ellipse cx="16" cy="16" rx="6.5" ry="9.5" transform="rotate(28 16 16)" className="fill-caramel" />
        <path d="M13 8.5c3.6 4.4 2.4 10.6 6 15" transform="rotate(28 16 16)" strokeWidth="1.6" fill="none" className={tone === "light" ? "stroke-cream" : "stroke-espresso"} />
      </svg>
      <span className={cn("font-display text-xl leading-none tracking-tight", tone === "light" ? "text-cream" : "text-espresso")}>
        The Roastery
      </span>
    </Link>
  );
}
