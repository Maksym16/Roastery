import { motto } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Ruled title bar: bold uppercase title, the italic motto on the right, and an
 * optional action cell (links, arrows, sort) separated by a vertical hairline.
 */
export default function SectionBar({
  title,
  as: Heading = "h2",
  actions,
  tagline = motto,
  className,
  id,
}: {
  title: React.ReactNode;
  as?: "h1" | "h2";
  actions?: React.ReactNode;
  tagline?: string[] | null;
  className?: string;
  id?: string;
}) {
  return (
    <header className={cn("border-y border-line/10", className)}>
      <div className="frame flex min-h-[88px] items-stretch lg:min-h-[110px]">
        <div className="flex min-w-0 flex-1 items-center justify-between gap-6 px-4 sm:px-6">
          <Heading id={id} className="text-xl font-bold uppercase leading-tight sm:text-2xl">
            {title}
          </Heading>
          {tagline && (
            <p className="hidden text-right text-xs font-medium uppercase italic leading-4 tracking-[0.1em] text-muted md:block">
              {tagline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          )}
        </div>
        {actions && (
          <div className="flex shrink-0 items-center gap-4 border-l border-line/10 px-4 sm:gap-8 sm:px-6">{actions}</div>
        )}
      </div>
    </header>
  );
}
