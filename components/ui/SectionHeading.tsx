import SplitHeading from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  /** Each entry is one masked line. Wrap words in <em> for the caramel italic accent. */
  title: React.ReactNode[];
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  immediate?: boolean;
  className?: string;
  children?: React.ReactNode;
};

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
  as = "h2",
  immediate,
  className,
  children,
}: Props) {
  return (
    <div className={cn("flex flex-col gap-5", align === "center" && "items-center text-center", className)}>
      {eyebrow && (
        <Reveal immediate={immediate}>
          <p className={cn("eyebrow", tone === "light" && "text-caramel")}>{eyebrow}</p>
        </Reveal>
      )}
      <SplitHeading
        as={as}
        lines={title}
        immediate={immediate}
        className={cn(
          "font-display text-display-lg font-normal [&_em]:italic [&_em]:text-caramel",
          tone === "light" ? "text-cream" : "text-espresso [&_em]:text-caramel-ink"
        )}
      />
      {intro && (
        <Reveal immediate={immediate} delay={0.15}>
          <p
            className={cn(
              "max-w-xl text-base leading-relaxed sm:text-lg",
              tone === "light" ? "text-cream/75" : "text-muted",
              align === "center" && "mx-auto"
            )}
          >
            {intro}
          </p>
        </Reveal>
      )}
      {children}
    </div>
  );
}
