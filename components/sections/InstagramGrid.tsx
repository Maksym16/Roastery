import Image from "next/image";
import { Instagram } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { media, site } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Black band: brand name + Instagram CTA on the left, a 1-large + 6-small photo mosaic on the right. */
export default function InstagramGrid() {
  return (
    <section className="bg-ink py-20 text-paper lg:py-24">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <Reveal>
          <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label={`${site.name} on Instagram`} className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-paper text-ink transition hover:opacity-80">
            <Instagram size={18} aria-hidden />
          </a>
          <h2 className="mt-12 text-[clamp(2.25rem,3.6vw,3rem)] font-bold uppercase leading-[0.95]">
            {site.name}
            <br />
            Coffee roasters
          </h2>
          <p className="mt-12 max-w-[280px] text-sm leading-6 text-paper/60">
            Follow along for new roasts, origins and brewing tips{" "}
            <a href={site.social.instagram} target="_blank" rel="noreferrer" className="text-paper underline underline-offset-4">
              {site.social.handle}
            </a>
            .
          </p>
        </Reveal>

        <Stagger className="grid grid-cols-3 gap-3 sm:grid-cols-5">
          {media.instagram.map((p, i) => (
            <StaggerItem
              key={p.src}
              className={cn(
                "relative aspect-square overflow-hidden rounded-2xl bg-ink-soft",
                i === 0 && "col-span-3 row-span-2 aspect-auto min-h-[16rem] sm:col-span-2",
                i === media.instagram.length - 1 && "hidden sm:block"
              )}
            >
              <Image
                src={`${p.src}?auto=format&fit=crop&w=${i === 0 ? 900 : 400}&q=70`}
                alt={p.alt}
                fill
                sizes={i === 0 ? "(min-width: 1024px) 30vw, 100vw" : "(min-width: 1024px) 14vw, 33vw"}
                className="object-cover transition-transform duration-700 ease-out-expo hover:scale-105"
              />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
