import { cn } from "@/lib/utils";

/** Outlined box with a small label notched into the top border (read-only value or a control). */
export default function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative flex h-10 min-w-0 items-center rounded-lg border border-ink px-4 text-sm", className)}>
      <span className="absolute -top-2 left-3 bg-paper px-1 text-[11px] leading-4 text-muted">{label}</span>
      <span className="truncate">{children}</span>
    </div>
  );
}
