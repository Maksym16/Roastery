"use client";

import Link from "next/link";
import { AnimatePresence, motion, useAnimationControls } from "motion/react";
import { ShoppingBag } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import useCart from "@/hooks/use-cart";
import { spring } from "@/lib/motion";

/** Cart link whose icon bounces and count rolls when an item is added. */
export default function CartButton() {
  const count = useCart((s) => s.items.length);
  const [mounted, setMounted] = useState(false);
  const controls = useAnimationControls();
  const prev = useRef(count);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (count > prev.current) {
      controls.start({ y: [0, -7, 0], rotate: [0, -10, 6, 0], transition: { duration: 0.55, ease: "easeOut" } });
    }
    prev.current = count;
  }, [count, controls]);

  const shown = mounted ? count : 0;

  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${shown} ${shown === 1 ? "item" : "items"}`}
      className="relative inline-flex h-11 items-center gap-2 rounded-full bg-espresso pl-4 pr-3 text-cream transition active:scale-[0.97] hover:bg-espresso-soft"
    >
      <motion.span animate={controls} className="inline-flex">
        <ShoppingBag size={18} aria-hidden />
      </motion.span>
      <span className="relative flex h-6 min-w-6 items-center justify-center overflow-hidden rounded-full bg-caramel px-1.5 text-xs font-semibold text-espresso">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={shown}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={spring.bouncy}
            className="tabular-nums"
            aria-hidden
          >
            {shown}
          </motion.span>
        </AnimatePresence>
      </span>
    </Link>
  );
}
