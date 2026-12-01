"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState } from "react";

import { menu } from "@/lib/content";
import { spring, tabContent } from "@/lib/motion";
import { cn } from "@/lib/utils";

const price = (n: number) => `$${n.toFixed(2)}`;

/** Café menu with an animated pill between tabs and crossfading content. */
export default function MenuTabs() {
  const [active, setActive] = useState(menu[0].id);
  const uid = useId();
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const current = menu.find((c) => c.id === active)!;

  // Arrow-key navigation per WAI-ARIA tabs pattern
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + menu.length) % menu.length;
    setActive(menu[next].id);
    tabsRef.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Menu categories"
        className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-cream-deep p-1.5"
      >
        {menu.map((cat, i) => {
          const selected = cat.id === active;
          return (
            <button
              key={cat.id}
              ref={(el) => {
                tabsRef.current[i] = el;
              }}
              role="tab"
              id={`${uid}-tab-${cat.id}`}
              aria-selected={selected}
              aria-controls={`${uid}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(cat.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "relative whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-colors sm:px-7",
                selected ? "text-cream" : "text-espresso hover:text-caramel-ink"
              )}
            >
              {selected && (
                <motion.span layoutId={`${uid}-pill`} transition={spring.snappy} className="absolute inset-0 rounded-full bg-espresso" />
              )}
              <span className="relative">{cat.label}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${uid}-panel`}
        aria-labelledby={`${uid}-tab-${active}`}
        className="mt-10"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={active}
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.04 } },
              exit: { opacity: 0, transition: { duration: 0.2 } },
            }}
            initial="hidden"
            animate="show"
            exit="exit"
            className="grid grid-cols-1 gap-x-16 md:grid-cols-2"
          >
            {current.items.map((item) => (
              <motion.li key={item.name} variants={tabContent} className="border-b border-line/10 py-6">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-display text-2xl">{item.name}</h3>
                  {item.tag && (
                    <span className="rounded-full bg-sage-soft px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-espresso">
                      {item.tag}
                    </span>
                  )}
                  <span className="mx-1 flex-1 translate-y-[-4px] border-b border-dotted border-line/30" aria-hidden />
                  <span className="font-semibold tabular-nums">{price(item.price)}</span>
                </div>
                <p className="mt-1.5 max-w-md text-sm text-muted">{item.description}</p>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
