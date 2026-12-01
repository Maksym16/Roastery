"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Category } from "@/types";
import { media, motto, site } from "@/lib/content";
import { ease } from "@/lib/motion";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: ease.outExpo, delay },
});

/**
 * Full-height dark hero: background roaster video, ruled columns, brand name,
 * product-category index on the right and a contact strip along the bottom.
 * Sits underneath the transparent header (pulled up by --header-h).
 */
export default function Hero({ categories }: { categories: Category[] }) {
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);

  // Autoplay only when the visitor hasn't asked for reduced motion.
  useEffect(() => {
    const v = video.current;
    if (!v || reduce) return;
    v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [reduce]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true)).catch(() => {});
    else {
      v.pause();
      setPlaying(false);
    }
  };

  const [first, ...rest] = site.name.split(" ");

  return (
    <section className="relative -mt-[var(--header-h)] flex min-h-[640px] flex-col bg-ink text-paper lg:h-[100svh]">
      <video
        ref={video}
        className="absolute inset-0 h-full w-full object-cover opacity-40 grayscale"
        src={media.heroVideo}
        poster={media.heroPoster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/20 to-ink/70" aria-hidden />

      {/* Main band */}
      <div className="frame-dark relative flex flex-1 flex-col pt-[var(--header-h)] lg:flex-row">
        <div className="relative flex flex-1 flex-col justify-between gap-16 px-5 py-10 sm:px-8 lg:py-12 lg:pl-8">
          <motion.p {...fade(0.1)} className="flex gap-3 text-xs font-medium uppercase italic leading-5 tracking-[0.1em]">
            <span aria-hidden className="font-serif text-2xl not-italic leading-none">&ldquo;</span>
            <span>
              {motto.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </span>
          </motion.p>

          <motion.h1 {...fade(0.2)} className="text-[clamp(3rem,7vw,5.5rem)] font-bold uppercase leading-[0.95]">
            {first}
            {rest.length > 0 && (
              <>
                <br />
                {rest.join(" ")}
              </>
            )}
          </motion.h1>

          <motion.button
            {...fade(0.35)}
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause background video" : "Play background video"}
            className="group relative mx-auto flex h-[72px] w-[72px] items-center justify-center self-end rounded-full border border-paper/80 transition hover:bg-paper hover:text-ink lg:absolute lg:bottom-12 lg:right-12"
          >
            <span aria-hidden className="absolute -inset-2.5 rounded-full border border-paper/20 motion-safe:animate-ping motion-safe:[animation-duration:2.5s]" />
            {playing ? <Pause size={22} aria-hidden /> : <Play size={22} className="translate-x-0.5" aria-hidden />}
          </motion.button>
        </div>

        {/* Category index */}
        <motion.nav
          {...fade(0.3)}
          aria-label="Our products"
          className="relative border-paper/20 px-5 pb-10 sm:px-8 lg:w-[290px] lg:border-l lg:px-6 lg:py-12"
        >
          <p className="text-2xl font-medium uppercase leading-9 tracking-[0.16em]">
            Our
            <br />
            products
          </p>
          <ul className="mt-10 space-y-3 text-sm font-medium uppercase tracking-[0.16em] lg:mt-16">
            <li>
              <Link href="/shop" className="transition hover:opacity-60">
                All products
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/category/${c.id}`} className="transition hover:opacity-60">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </motion.nav>
      </div>

      {/* Contact strip */}
      <div className="relative border-t border-paper/20">
        <div className="frame-dark flex flex-col text-sm uppercase tracking-[0.12em] sm:flex-row">
          <div className="grid flex-1 grid-cols-1 sm:grid-cols-3">
            <a href={site.social.instagram} target="_blank" rel="noreferrer" className="flex h-14 items-center justify-center transition hover:bg-paper/10 sm:h-20">
              Instagram
            </a>
            <a href={`mailto:${site.email}`} className="flex h-14 items-center justify-center normal-case tracking-normal transition hover:bg-paper/10 sm:h-20">
              {site.email}
            </a>
            <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="flex h-14 items-center justify-center transition hover:bg-paper/10 sm:h-20">
              {site.phone}
            </a>
          </div>
          <a
            href={site.address.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex h-20 flex-col justify-center border-paper/20 px-6 text-xs normal-case tracking-normal transition hover:bg-paper/10 sm:border-l lg:w-[290px]"
          >
            <span className="font-bold uppercase">{site.address.line1}</span>
            <span className="uppercase">Get directions</span>
          </a>
        </div>
      </div>
    </section>
  );
}
