import SplitHeading from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { motto } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Inner-page header: breadcrumbs, then a ruled band with a big uppercase title, intro and the motto. */
export default function PageHero({
  eyebrow,
  title,
  intro,
  children,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode[];
  intro?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <>
      <Breadcrumbs items={[{ label: eyebrow }]} />
      <header className={cn("border-y border-line/10", className)}>
        <div className="frame flex flex-col gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:py-16">
          <div className="max-w-4xl">
            <SplitHeading
              as="h1"
              immediate
              lines={title}
              className="font-display text-display-lg font-bold [&_em]:font-light"
            />
            {intro && (
              <Reveal immediate delay={0.15}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">{intro}</p>
              </Reveal>
            )}
            {children && <div className="mt-8">{children}</div>}
          </div>
          <p className="hidden shrink-0 text-right text-xs font-medium uppercase italic leading-4 tracking-[0.1em] text-muted lg:block">
            {motto.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </p>
        </div>
      </header>
    </>
  );
}
