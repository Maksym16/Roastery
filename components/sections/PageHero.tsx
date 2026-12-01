import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

/** Compact editorial page header used by every inner page. */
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
    <section className={cn("pb-12 pt-14 sm:pb-16 sm:pt-20", className)}>
      <div className="container-site">
        <SectionHeading as="h1" immediate eyebrow={eyebrow} title={title} intro={intro} className="max-w-4xl [&_h1]:text-display-xl">
          {children}
        </SectionHeading>
      </div>
    </section>
  );
}
