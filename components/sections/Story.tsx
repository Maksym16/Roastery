import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Image from "next/image";
import CountUp from "@/components/motion/CountUp";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { scaleIn } from "@/lib/motion";
import { media, stats } from "@/lib/content";

export default function Story({ showLink = true }: { showLink?: boolean }) {
  return (
    <section className="section">
      <div className="container-site grid-12 items-center gap-y-14">
        <Reveal variants={scaleIn} className="relative col-span-4 sm:col-span-8 lg:col-span-6">
          <div className="relative aspect-[5/6] overflow-hidden rounded-panel bg-ink">
            <Image
              src={`${media.about.roaster.src}?auto=format&fit=crop&w=1000&q=70`}
              alt={media.about.roaster.alt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-3 hidden aspect-square w-2/5 overflow-hidden rounded-card bg-paper-deep ring-8 ring-paper sm:block lg:-right-10">
            <Image
              src={`${media.about.greenBeans.src}?auto=format&fit=crop&w=500&q=70`}
              alt={media.about.greenBeans.alt}
              fill
              sizes="(min-width: 1024px) 18vw, 40vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="col-span-4 sm:col-span-8 lg:col-span-5 lg:col-start-8">
          <SectionHeading
            eyebrow="Our story"
            title={["Roasted by", <>hand, <em>tasted</em></>, "by everyone."]}
            intro="We started with a 1kg roaster in a garage and one rule: never sell a coffee we wouldn't brew at home. A decade on, every batch is still cupped before it leaves the roastery."
          />

          <Stagger className="mt-12 grid grid-cols-3 gap-4 border-t border-line/15 pt-8">
            {stats.map((s) => (
              <StaggerItem key={s.label}>
                <p className="font-display text-4xl sm:text-5xl">
                  <CountUp value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-xs uppercase tracking-wider text-muted sm:text-sm sm:normal-case sm:tracking-normal">
                  {s.label}
                </p>
              </StaggerItem>
            ))}
          </Stagger>

          {showLink && (
            <Reveal className="mt-10">
              <ButtonLink href="/about" variant="outline">
                Read our story <ArrowRight size={16} aria-hidden />
              </ButtonLink>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
