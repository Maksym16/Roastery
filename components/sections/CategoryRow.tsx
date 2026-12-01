"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Product } from "@/types";
import ProductCard from "@/components/ui/ProductCard";
import SectionBar from "@/components/ui/SectionBar";
import { cn } from "@/lib/utils";

const arrow =
  "flex h-12 w-12 items-center justify-center rounded-2xl border border-ink transition hover:bg-ink hover:text-paper active:scale-95 disabled:pointer-events-none disabled:opacity-30";

/** Section bar + horizontally scrolling product row (scroll-snap, arrow buttons, swipe on touch). */
export default function CategoryRow({
  title,
  href,
  allLabel,
  products,
}: {
  title: string;
  href?: string;
  allLabel?: string;
  products: Product[];
}) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * card.offsetWidth, behavior: "smooth" });
  };

  const id = `row-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <section aria-labelledby={id}>
      <SectionBar
        id={id}
        title={title}
        actions={
          <>
            {href && (
              <Link href={href} className="hidden text-sm font-semibold uppercase underline underline-offset-4 hover:no-underline sm:block">
                {allLabel ?? `All ${title}`}
              </Link>
            )}
            <div className="flex gap-2">
              <button type="button" className={arrow} onClick={() => step(-1)} disabled={edges.start} aria-label={`Previous ${title}`} aria-controls={`${id}-track`}>
                <ChevronLeft size={20} aria-hidden />
              </button>
              <button type="button" className={arrow} onClick={() => step(1)} disabled={edges.end} aria-label={`Next ${title}`} aria-controls={`${id}-track`}>
                <ChevronRight size={20} aria-hidden />
              </button>
            </div>
          </>
        }
      />
      <div className="frame">
        <ul
          ref={track}
          id={`${id}-track`}
          onScroll={update}
          className="scrollbar-none flex snap-x snap-mandatory overflow-x-auto"
        >
          {products.map((p, i) => (
            <li
              key={p.id}
              className={cn(
                "w-[88%] shrink-0 snap-start border-line/10 sm:w-1/2 lg:w-1/3",
                i < products.length - 1 && "border-r"
              )}
            >
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
