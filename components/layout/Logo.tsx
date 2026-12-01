import Link from "next/link";
import { cn } from "@/lib/utils";

/** Brand mark + wordmark. `stacked` renders the large two-line footer version. */
export default function Logo({
  className,
  tone = "dark",
  stacked,
}: {
  className?: string;
  tone?: "dark" | "light";
  stacked?: boolean;
}) {
  const light = tone === "light";
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label="The Roastery — home">
      <svg viewBox="0 0 32 32" className={cn("shrink-0 transition-transform duration-700 ease-out-expo group-hover:rotate-[24deg]", stacked ? "h-12 w-12" : "h-8 w-8")} aria-hidden>
        <circle cx="16" cy="16" r="16" className={light ? "fill-paper" : "fill-ink"} />
        <ellipse cx="16" cy="16" rx="6.5" ry="9.5" transform="rotate(28 16 16)" className={light ? "fill-ink" : "fill-paper"} />
        <path d="M13 8.5c3.6 4.4 2.4 10.6 6 15" transform="rotate(28 16 16)" strokeWidth="1.6" fill="none" className={light ? "stroke-paper" : "stroke-ink"} />
      </svg>
      <span className={cn("font-extrabold uppercase", stacked ? "text-2xl leading-[1.05]" : "text-base leading-none tracking-[0.02em]", light ? "text-paper" : "text-ink")}>
        {stacked ? (
          <>
            The
            <br />
            Roastery
          </>
        ) : (
          "The Roastery"
        )}
      </span>
    </Link>
  );
}
