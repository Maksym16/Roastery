"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * PLACEHOLDER illustration: swap for a transparent-background cup photo
 * (e.g. /public/hero-cup.png via next/image) when real photography is ready.
 */
export default function HeroCup({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  const steam = (d: string, delay: number) => (
    <motion.path
      d={d}
      fill="none"
      stroke="rgb(var(--cream))"
      strokeWidth="5"
      strokeLinecap="round"
      initial={{ opacity: 0, y: 10 }}
      animate={reduce ? { opacity: 0.5, y: 0 } : { opacity: [0, 0.7, 0], y: [10, -14, -30] }}
      transition={reduce ? { duration: 0 } : { duration: 3.2, repeat: Infinity, delay, ease: "easeInOut" }}
    />
  );

  return (
    <svg viewBox="0 0 260 260" className={className} role="img" aria-label="Illustration of a latte in a ceramic cup">
      {/* steam */}
      <g opacity="0.9">
        {steam("M108 70c-10-14 10-22 0-38", 0)}
        {steam("M132 66c-10-14 10-22 0-38", 0.9)}
        {steam("M156 70c-10-14 10-22 0-38", 1.8)}
      </g>
      {/* saucer */}
      <ellipse cx="130" cy="214" rx="108" ry="26" fill="rgb(var(--espresso))" opacity="0.18" />
      <ellipse cx="130" cy="206" rx="104" ry="24" fill="#EFE6D8" />
      <ellipse cx="130" cy="203" rx="72" ry="14" fill="#E2D5C2" />
      {/* handle */}
      <path d="M204 120c26-4 38 12 34 30s-22 28-44 24" fill="none" stroke="#F7F1E8" strokeWidth="14" strokeLinecap="round" />
      <path d="M204 120c26-4 38 12 34 30s-22 28-44 24" fill="none" stroke="#E2D5C2" strokeWidth="4" strokeLinecap="round" transform="translate(2 4)" opacity="0.6" />
      {/* cup body */}
      <path d="M44 100h172c0 0 2 48-20 78-14 19-36 26-66 26s-52-7-66-26C42 148 44 100 44 100z" fill="#F7F1E8" />
      <path d="M200 108c-2 30-10 54-26 72-12 13-28 20-44 22 30-1 50-8 64-26 20-28 20-68 20-68z" fill="#E7DBC9" />
      {/* rim + coffee */}
      <ellipse cx="130" cy="100" rx="86" ry="18" fill="#FBF7F1" />
      <ellipse cx="130" cy="101" rx="76" ry="13" fill="rgb(var(--caramel))" />
      <ellipse cx="130" cy="101" rx="76" ry="13" fill="none" stroke="#7B4F2E" strokeWidth="3" opacity="0.6" />
      {/* latte art */}
      <path d="M130 108c-14-6-20-11-16-15 3-3 9-2 16 4 7-6 13-7 16-4 4 4-2 9-16 15z" fill="#F7F1E8" opacity="0.95" />
      <path d="M104 101c8-3 18-4 26-4s18 1 26 4" stroke="#F7F1E8" strokeWidth="2" fill="none" opacity="0.7" />
    </svg>
  );
}
