"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";

import { Category, Product, RoastType, Size } from "@/types";
import ProductCard from "@/components/ui/ProductCard";
import NoResults from "@/components/ui/NoResults";
import RoastDot from "@/components/ui/RoastDot";
import SectionBar from "@/components/ui/SectionBar";
import Breadcrumbs, { Crumb } from "@/components/ui/Breadcrumbs";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Sort = "new" | "price-asc" | "price-desc" | "name";
const sorts: { value: Sort; label: string }[] = [
  { value: "new", label: "What's new" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name A–Z" },
];

type Props = {
  title: string;
  crumbs: Crumb[];
  products: Product[];
  categories: Category[];
  roastTypes: RoastType[];
  sizes: Size[];
  /** Current category, or undefined for "All products" */
  categoryId?: string;
  /** Search term from the header search (?q=) */
  query?: string;
};

/** Catalog page body: breadcrumbs, title bar with sort, filter sidebar, ruled product grid. Filters run client-side. */
export default function Catalog({ title, crumbs, products, categories, roastTypes, sizes, categoryId, query }: Props) {
  const router = useRouter();
  const [roast, setRoast] = useState<string[]>([]);
  const [size, setSize] = useState<string[]>([]);
  const [origin, setOrigin] = useState<string[]>([]);
  const [sort, setSort] = useState<Sort>("new");
  const [mobileOpen, setMobileOpen] = useState(false);

  const origins = useMemo(
    () => Array.from(new Set(products.map((p) => p.region?.name).filter(Boolean) as string[])).sort(),
    [products]
  );
  // Only offer filter values that at least one product in this view has
  const roastOpts = roastTypes.filter((r) => products.some((p) => p.roastType?.id === r.id));
  const sizeOpts = sizes.filter((s) => products.some((p) => p.size?.id === s.id));

  const q = query?.trim().toLowerCase();
  const filtered = products
    .filter(
      (p) =>
        (!q || [p.name, p.region?.name, p.category?.name, p.roastType?.name].some((v) => v?.toLowerCase().includes(q))) &&
        (!roast.length || roast.includes(p.roastType?.id)) &&
        (!size.length || size.includes(p.size?.id)) &&
        (!origin.length || origin.includes(p.region?.name))
    )
    .sort((a, b) => {
      if (sort === "price-asc") return Number(a.price) - Number(b.price);
      if (sort === "price-desc") return Number(b.price) - Number(a.price);
      if (sort === "name") return a.name.localeCompare(b.name);
      return 0; // API already returns newest first
    });

  const activeCount = roast.length + size.length + origin.length;
  const reset = () => {
    setRoast([]);
    setSize([]);
    setOrigin([]);
    if (query) router.push(categoryId ? `/category/${categoryId}` : "/shop");
  };

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const sidebar = (
    <>
      <Group title="Categories" defaultOpen>
        <CheckLink href="/shop" checked={!categoryId} label="All products" />
        {categories.map((c) => (
          <CheckLink key={c.id} href={`/category/${c.id}`} checked={c.id === categoryId} label={c.name} />
        ))}
      </Group>
      {roastOpts.length > 0 && (
        <Group title="Roasting" defaultOpen={roast.length > 0}>
          {roastOpts.map((r) => (
            <CheckBox key={r.id} checked={roast.includes(r.id)} onChange={() => toggle(roast, setRoast, r.id)}>
              <RoastDot color={r.value} /> {r.name}
            </CheckBox>
          ))}
        </Group>
      )}
      {origins.length > 0 && (
        <Group title="Country" defaultOpen={origin.length > 0}>
          {origins.map((o) => (
            <CheckBox key={o} checked={origin.includes(o)} onChange={() => toggle(origin, setOrigin, o)}>
              {o}
            </CheckBox>
          ))}
        </Group>
      )}
      {sizeOpts.length > 0 && (
        <Group title="Packaging" defaultOpen={size.length > 0}>
          {sizeOpts.map((s) => (
            <CheckBox key={s.id} checked={size.includes(s.id)} onChange={() => toggle(size, setSize, s.id)}>
              {s.value} <span className="text-muted">· {s.name}</span>
            </CheckBox>
          ))}
        </Group>
      )}
      <div className="py-8 text-center">
        <button type="button" onClick={reset} className="text-sm underline underline-offset-4 hover:no-underline">
          Reset filter
        </button>
      </div>
    </>
  );

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <SectionBar
        as="h1"
        title={title}
        actions={
          <>
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-controls="catalog-filters"
              className="flex h-10 items-center gap-2 rounded-lg border border-ink px-3 text-sm lg:hidden"
            >
              <SlidersHorizontal size={16} aria-hidden />
              Filters{activeCount > 0 && ` (${activeCount})`}
            </button>
            <label className="relative hidden sm:block">
              <span className="sr-only">Sort products</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="h-10 w-[200px] appearance-none rounded-lg border border-ink bg-paper pl-4 pr-10 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                {sorts.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" aria-hidden />
            </label>
          </>
        }
      />

      <div className="frame flex flex-col lg:flex-row">
        {/* Sidebar: always visible on desktop, collapsible on mobile */}
        <aside className="border-line/10 lg:w-[300px] lg:shrink-0 lg:border-r">
          <div className="hidden lg:sticky lg:top-[var(--header-h)] lg:block">{sidebar}</div>
          <AnimatePresence initial={false}>
            {mobileOpen && (
              <motion.div
                id="catalog-filters"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1, transition: { duration: 0.35, ease: ease.outExpo } }}
                exit={{ height: 0, opacity: 0, transition: { duration: 0.2 } }}
                className="overflow-hidden border-b border-line/10 lg:hidden"
              >
                {sidebar}
              </motion.div>
            )}
          </AnimatePresence>
        </aside>

        <div className="min-w-0 flex-1">
          {query && (
            <div className="flex items-center gap-3 border-b border-line/10 px-4 py-4 text-sm sm:px-6">
              Results for <strong>&ldquo;{query}&rdquo;</strong>
              <Link href={categoryId ? `/category/${categoryId}` : "/shop"} aria-label="Clear search" className="flex h-7 w-7 items-center justify-center rounded-lg border border-ink">
                <X size={14} aria-hidden />
              </Link>
            </div>
          )}
          <p className="sr-only" aria-live="polite">
            Showing {filtered.length} of {products.length} products
          </p>
          {filtered.length === 0 ? (
            <div className="p-6">
              <NoResults />
            </div>
          ) : (
            <ul className="-mr-px grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence initial={false}>
                {filtered.map((p) => (
                  <motion.li
                    key={p.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    className="cell"
                  >
                    <ProductCard product={p} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>
      </div>
    </>
  );
}

function Group({ title, defaultOpen, children }: { title: string; defaultOpen?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="border-b border-line/10 px-4 sm:px-6 lg:px-[30px]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex h-[74px] w-full items-center justify-between text-base font-bold"
      >
        {title}
        <ChevronDown size={16} className={cn("transition-transform duration-300", open && "rotate-180")} aria-hidden />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto", transition: { duration: 0.3, ease: ease.outExpo } }}
            exit={{ height: 0, transition: { duration: 0.2 } }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-1 pb-6">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const box = (checked: boolean) =>
  cn(
    "flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border border-ink transition",
    checked ? "bg-ink text-paper" : "bg-paper"
  );

function CheckBox({ checked, onChange, children }: { checked: boolean; onChange: () => void; children: React.ReactNode }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-1 text-xs">
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={onChange} />
      <span className={cn(box(checked), "peer-focus-visible:ring-2 peer-focus-visible:ring-ink peer-focus-visible:ring-offset-2")} aria-hidden>
        {checked && <Check size={11} strokeWidth={3} />}
      </span>
      <span className="inline-flex items-center gap-2">{children}</span>
    </label>
  );
}

function CheckLink({ href, checked, label }: { href: string; checked: boolean; label: string }) {
  return (
    <Link href={href} aria-current={checked ? "page" : undefined} className="flex items-center gap-3 py-1 text-xs transition hover:opacity-70">
      <span className={box(checked)} aria-hidden>
        {checked && <Check size={11} strokeWidth={3} />}
      </span>
      {label}
    </Link>
  );
}
