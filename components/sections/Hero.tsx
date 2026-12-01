"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

import SplitHeading from "@/components/motion/SplitHeading";
import Magnetic from "@/components/motion/Magnetic";
import { ButtonLink } from "@/components/ui/Button";
import HeroCup from "./HeroCup";
import { Product } from "@/types";
import { ease } from "@/lib/motion";

const after = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: ease.outExpo, delay },
});

export default function Hero({ featured }: { featured?: Product }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Parallax — disabled for reduced motion
  const artY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 120]);
  const cupY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -80]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 140]);

  const image = featured?.images?.[0]?.url;

  return (
    <section ref={ref} className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pb-32">
      <div className="container-site grid-12 items-center gap-y-14">
        {/* Copy */}
        <div className="col-span-4 sm:col-span-8 lg:col-span-7">
          <motion.p {...after(0)} className="eyebrow flex items-center gap-3">
            <span className="h-px w-10 bg-caramel-ink" aria-hidden />
            Small-batch specialty roastery
          </motion.p>

          <SplitHeading
            as="h1"
            immediate
            delay={0.1}
            className="mt-6 font-display text-display-xl font-light"
            lines={[
              "Discover",
              <>
                your <em className="italic text-caramel-ink">perfect</em>
              </>,
              "bean.",
            ]}
          />

          <motion.p {...after(0.55)} className="mt-8 max-w-md text-lg leading-relaxed text-muted">
            Single origins, house blends and espresso, roasted every week in small batches and shipped
            while they&apos;re at their peak.
          </motion.p>

          <motion.div {...after(0.7)} className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <ButtonLink href="/shop" size="lg">
                Order now
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </ButtonLink>
            </Magnetic>
            <Magnetic>
              <ButtonLink href="/menu" size="lg" variant="outline">
                View menu
              </ButtonLink>
            </Magnetic>
          </motion.div>
        </div>

        {/* Art */}
        <motion.div
          className="relative col-span-4 sm:col-span-6 sm:col-start-2 lg:col-span-5 lg:col-start-8"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: ease.outExpo, delay: 0.35 }}
        >
          <motion.div
            style={{ y: artY }}
            className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] bg-espresso shadow-lift"
          >
            {image && (
              <Image
                src={image}
                alt={featured ? `${featured.name} — featured roast` : ""}
                fill
                priority
                sizes="(min-width: 1024px) 38vw, (min-width: 640px) 70vw, 92vw"
                className="scale-110 object-cover"
              />
            )}
            {featured && (
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-full bg-cream/90 py-2 pl-5 pr-2 text-sm backdrop-blur">
                <span>
                  <span className="text-muted">This week · </span>
                  <span className="font-semibold">{featured.name}</span>
                </span>
                <ButtonLink href={`/product/${featured.id}`} size="sm">
                  Shop
                </ButtonLink>
              </div>
            )}
          </motion.div>

          {/* Floating cup — spills out of the frame */}
          <motion.div style={{ y: cupY }} className="absolute -left-1 -top-16 w-36 sm:-left-16 sm:-top-10 sm:w-52 lg:-left-24 lg:w-60">
            <motion.div
              animate={reduce ? undefined : { y: [0, -12, 0], rotate: [-2, 1.5, -2] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="drop-shadow-[0_30px_30px_rgba(43,29,20,0.25)]"
            >
              <HeroCup className="h-auto w-full" />
            </motion.div>
          </motion.div>

          {/* Rotating badge */}
          <motion.div
            style={{ rotate: badgeRotate }}
            className="absolute -right-3 top-8 hidden h-28 w-28 sm:block lg:-right-8"
            aria-hidden
          >
            <svg viewBox="0 0 120 120" className="h-full w-full">
              <defs>
                <path id="badge-circle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0" />
              </defs>
              <circle cx="60" cy="60" r="58" fill="rgb(var(--sage))" />
              <text className="fill-cream text-[10.5px] font-semibold uppercase tracking-[0.3em]">
                <textPath href="#badge-circle">Roasted weekly • Shipped fresh •</textPath>
              </text>
              <circle cx="60" cy="60" r="16" fill="rgb(var(--cream))" />
              <ellipse cx="60" cy="60" rx="6" ry="9" transform="rotate(28 60 60)" fill="rgb(var(--espresso))" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
