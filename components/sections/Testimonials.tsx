import { Instagram } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Placeholder from "@/components/ui/Placeholder";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { scaleIn } from "@/lib/motion";
import { site, testimonials } from "@/lib/content";
import { cn } from "@/lib/utils";

// PLACEHOLDER — swap for real Instagram posts (or an embed/feed API).
const gallery: { label: string; tone: "caramel" | "espresso" | "sage"; className: string }[] = [
  { label: "Latte art", tone: "caramel", className: "row-span-2" },
  { label: "Café interior", tone: "espresso", className: "" },
  { label: "Pour over", tone: "sage", className: "" },
  { label: "Bean bags", tone: "espresso", className: "row-span-2" },
  { label: "Pastries", tone: "caramel", className: "" },
  { label: "Barista", tone: "sage", className: "" },
];

export default function Testimonials() {
  return (
    <section className="section bg-cream-deep/60">
      <div className="container-site">
        <SectionHeading
          eyebrow="Kind words"
          align="center"
          title={["From our", <><em>regulars</em></>]}
          className="mx-auto max-w-3xl"
        />

        <Stagger className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3" gap={0.12}>
          {testimonials.map((t, i) => (
            <StaggerItem
              key={t.name}
              className={cn(
                "flex flex-col justify-between rounded-panel p-7 shadow-soft sm:p-8",
                i === 1 ? "bg-espresso text-cream md:-mt-6 md:mb-6" : "bg-cream"
              )}
            >
              <figure>
                <svg width="34" height="26" viewBox="0 0 34 26" aria-hidden className={i === 1 ? "fill-caramel" : "fill-caramel-ink"}>
                  <path d="M0 26V15C0 6.5 4.3 1.5 13 0l1.4 3.6C9.6 5 7.4 8 7.2 12H14v14H0zm19.8 0V15c0-8.5 4.3-13.5 13-15l1.2 3.6C29.2 5 27.1 8 26.9 12h6.9v14h-14z" />
                </svg>
                <blockquote className="mt-6 font-display text-2xl leading-snug">{t.quote}</blockquote>
                <figcaption className="mt-8 text-sm">
                  <span className="font-semibold">{t.name}</span>
                  <span className={i === 1 ? "text-cream/70" : "text-muted"}> · {t.meta}</span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-24 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <h3 className="font-display text-display-sm">
            Follow along <em className="italic text-caramel-ink">{site.social.handle}</em>
          </h3>
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
          >
            <Instagram size={16} aria-hidden /> Open Instagram
          </a>
        </div>
        <Stagger className="mt-8 grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] md:grid-cols-4 lg:gap-4" gap={0.06}>
          {gallery.map((g) => (
            <StaggerItem key={g.label} variants={scaleIn} className={cn("group overflow-hidden rounded-card", g.className)}>
              <Placeholder
                label={g.label}
                tone={g.tone}
                className="h-full w-full transition-transform duration-700 ease-out-expo group-hover:scale-105"
              />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
