"use client";

import { motion, type Variants } from "motion/react";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  /** Reveal on mount instead of when scrolled into view */
  immediate?: boolean;
};

/** AnimatedReveal: fades + rises its content when it scrolls into view (once). */
export function Reveal({ children, className, variants = fadeUp, delay = 0, immediate }: RevealProps) {
  const trigger = immediate ? { animate: "show" } : { whileInView: "show", viewport: viewportOnce };
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      {...trigger}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = {
  children: React.ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
  amount?: number;
  as?: "div" | "ul";
};

/** Parent for grids/lists — children should be <StaggerItem>. */
export function Stagger({ children, className, gap = 0.08, delay = 0, amount = 0.2, as = "div" }: StaggerProps) {
  const Comp = as === "ul" ? motion.ul : motion.div;
  return (
    <Comp
      className={className}
      variants={stagger(gap, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({
  children,
  className,
  variants = fadeUp,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  as?: "div" | "li";
}) {
  const Comp = as === "li" ? motion.li : motion.div;
  return (
    <Comp className={className} variants={variants}>
      {children}
    </Comp>
  );
}
