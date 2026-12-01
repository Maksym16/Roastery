import { cn } from "@/lib/utils";

/**
 * Infinite horizontal strip. Content is duplicated once and the track is
 * translated -50% in CSS, so the loop is seamless and runs on the compositor.
 * Disabled under prefers-reduced-motion (see globals.css).
 */
export default function Marquee({
  items,
  className,
  duration = 40,
}: {
  items: string[];
  className?: string;
  duration?: number;
}) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-6 sm:px-10">{item}</span>
          <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" className="shrink-0 text-caramel">
            <ellipse cx="12" cy="12" rx="7" ry="10" fill="currentColor" transform="rotate(30 12 12)" />
            <path d="M9 4c3 4 3 12 6 16" stroke="rgb(var(--espresso))" strokeWidth="1.4" fill="none" transform="rotate(30 12 12)" />
          </svg>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={cn("relative flex overflow-hidden", className)}>
      <div
        className="animate-marquee flex w-max"
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
