import { cn } from "@/lib/utils";

/** Small swatch showing the roast colour from the CMS. */
export default function RoastDot({ color, className }: { color?: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("inline-block h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-line/20", className)}
      style={{ backgroundColor: color }}
    />
  );
}
