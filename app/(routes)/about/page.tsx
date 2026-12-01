import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Story from "@/components/sections/Story";
import SectionHeading from "@/components/ui/SectionHeading";
import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { media, process } from "@/lib/content";
import { scaleIn } from "@/lib/motion";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={["Coffee,", <>done <em>slowly.</em></>]}
        intro="We're a small team of roasters and cuppers who care about every step between the farm and your cup."
      />
      <div className="container-site">
        <Reveal variants={scaleIn} immediate delay={0.3}>
          <div className="relative aspect-[16/9] overflow-hidden rounded-panel bg-ink sm:aspect-[21/9]">
            <Image
              src={`${media.about.wide.src}?auto=format&fit=crop&w=1800&q=70`}
              alt={media.about.wide.alt}
              fill
              priority
              sizes="(min-width: 1344px) 1248px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>

      <Story showLink={false} />

      <section className="section bg-ink text-paper">
        <div className="container-site">
          <SectionHeading tone="light" eyebrow="How we roast" title={["From farm", <>to <em>cup</em></>]} className="mb-14" />
          <Stagger className="grid gap-5 md:grid-cols-3" gap={0.12}>
            {process.map((p) => (
              <StaggerItem key={p.step} className="rounded-panel bg-ink-soft p-8">
                <p className="font-display text-6xl font-extrabold text-accent">{p.step}</p>
                <h3 className="mt-8 font-display text-3xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-paper/75">{p.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container-site flex flex-col items-center text-center">
          <SectionHeading align="center" eyebrow="Taste it" title={["Ready for", <>your next <em>bag?</em></>]} />
          <Reveal className="mt-10">
            <ButtonLink href="/shop" size="lg">Shop beans</ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
