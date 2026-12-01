"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

import ProductCard from "@/components/ui/ProductCard";
import NoResults from "@/components/ui/NoResults";
import RoastDot from "@/components/ui/RoastDot";
import { Product, RoastType } from "@/types";
import { ease, spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Props = {
  products: Product[];
  /** Ordered light → dark, from the CMS */
  roastTypes: RoastType[];
};

/** Filterable product grid (roast level + origin), filtered client-side. */
export default function ShopGrid({ products, roastTypes }: Props) {
  const [roast, setRoast] = useState<string | null>(null);
  const [origin, setOrigin] = useState<string | null>(null);

  const roasts = useMemo(
    () => roastTypes.filter((r) => products.some((p) => p.roastType?.id === r.id)),
    [roastTypes, products]
  );
  const origins = useMemo(
    () => Array.from(new Set(products.map((p) => p.region?.name).filter(Boolean) as string[])).sort(),
    [products]
  );

  const filtered = products.filter(
    (p) => (!roast || p.roastType?.id === roast) && (!origin || p.region?.name === origin)
  );

  return (
    <div>
      <div className="mb-10 flex flex-col gap-6 rounded-panel bg-cream-deep/70 p-5 sm:p-6 lg:flex-row lg:items-start lg:gap-10">
        <FilterGroup
          id="roast"
          label="Roast level"
          options={roasts.map((r) => ({ value: r.id, label: r.name, color: r.value }))}
          value={roast}
          onChange={setRoast}
        />
        <FilterGroup
          id="origin"
          label="Origin"
          options={origins.map((o) => ({ value: o, label: o }))}
          value={origin}
          onChange={setOrigin}
        />
      </div>

      <p className="mb-6 text-sm text-muted" aria-live="polite">
        Showing {filtered.length} of {products.length} coffees
      </p>

      {filtered.length === 0 ? (
        <NoResults />
      ) : (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
          <AnimatePresence initial={false}>
            {filtered.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: ease.outExpo, delay: i * 0.03 } }}
                exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.15 } }}
                transition={spring.soft}
              >
                <ProductCard product={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}

type Option = { value: string; label: string; color?: string };

function FilterGroup({
  id,
  label,
  options,
  value,
  onChange,
}: {
  id: string;
  label: string;
  options: Option[];
  value: string | null;
  onChange: (v: string | null) => void;
}) {
  const all: Option = { value: "__all", label: "All" };
  return (
    <fieldset className="min-w-0 flex-1">
      <legend className="eyebrow mb-3">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {[all, ...options].map((o) => {
          const active = o.value === "__all" ? value === null : value === o.value;
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(o.value === "__all" ? null : active ? null : o.value)}
              className={cn(
                "relative isolate inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors active:scale-[0.97]",
                active ? "text-cream" : "text-espresso ring-1 ring-inset ring-line/15 hover:ring-line/40"
              )}
            >
              {active && (
                <motion.span
                  layoutId={`filter-pill-${id}`}
                  transition={spring.snappy}
                  className="absolute inset-0 -z-10 rounded-full bg-espresso"
                />
              )}
              {o.color && <RoastDot color={o.color} className={cn(active && "ring-cream/40")} />}
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
