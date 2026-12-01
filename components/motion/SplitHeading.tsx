"use client";

import { motion } from "motion/react";
import { maskLine, stagger, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Line = React.ReactNode;

type SplitHeadingProps = {
  lines: Line[];
  as?: "h1" | "h2";
  className?: string;
  lineClassName?: string;
  /** Animate on page load instead of on scroll */
  immediate?: boolean;
  delay?: number;
};

/**
 * Heading whose lines slide up from behind a mask, one after another.
 * Screen readers get the plain text through aria-label-free markup: each
 * line is real text in the DOM, only visually clipped during the animation.
 */
export default function SplitHeading({
  lines,
  as = "h2",
  className,
  lineClassName,
  immediate,
  delay = 0,
}: SplitHeadingProps) {
  const Tag = as === "h1" ? motion.h1 : motion.h2;
  const trigger = immediate ? { animate: "show" } : { whileInView: "show", viewport: viewportOnce };

  return (
    <Tag className={className} variants={stagger(0.09, delay)} initial="hidden" {...trigger}>
      {lines.map((line, i) => (
        // pb/-mb keeps descenders (g, y, p) from being clipped by the mask
        <span key={i} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
          <motion.span className={cn("block will-change-transform", lineClassName)} variants={maskLine}>
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
