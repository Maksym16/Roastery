"use client";

import Link from "next/link";
import { motion, useAnimationControls } from "motion/react";
import { ShoppingBag } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import useCart from "@/hooks/use-cart";
import { formatter, cn } from "@/lib/utils";

/** Header cell: "In cart (n) $total". Nudges when an item is added. */
export default function CartButton({ className }: { className?: string }) {
  const items = useCart((s) => s.items);
  const [mounted, setMounted] = useState(false);
  const controls = useAnimationControls();
  const prev = useRef(items.length);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (items.length > prev.current) {
      controls.start({ y: [0, -4, 0], transition: { duration: 0.45, ease: "easeOut" } });
    }
    prev.current = items.length;
  }, [items.length, controls]);

  // Cart is persisted in localStorage: render zeroes until mounted to avoid a hydration mismatch.
  const count = mounted ? items.length : 0;
  const total = mounted ? items.reduce((sum, i) => sum + Number(i.price), 0) : 0;

  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}, ${formatter.format(total)}`}
      className={cn("flex items-center gap-2 px-4 text-xs font-medium uppercase tracking-[0.04em] transition hover:opacity-60 sm:px-8 lg:w-[230px] lg:justify-center", className)}
    >
      <motion.span animate={controls} className="inline-flex items-center gap-2" aria-hidden>
        <ShoppingBag size={16} className="sm:hidden" />
        <span className="hidden sm:inline">In cart</span>
        <span className="tabular-nums">({count})</span>
        <span className="hidden tabular-nums sm:inline">{formatter.format(total)}</span>
      </motion.span>
    </Link>
  );
}
