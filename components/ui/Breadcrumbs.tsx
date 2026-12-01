import Link from "next/link";
import { Fragment } from "react";

export type Crumb = { label: string; href?: string };

/** Tiny uppercase trail: HOME • CATALOG • COFFEE */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="frame">
      <ol className="flex flex-wrap items-center gap-x-2 px-4 py-4 text-[11px] font-medium uppercase tracking-[0.08em] sm:px-6">
        {[{ label: "Home", href: "/" }, ...items].map((c, i, all) => (
          <Fragment key={`${c.label}-${i}`}>
            {i > 0 && <li aria-hidden className="h-1 w-1 rounded-full bg-ink" />}
            <li>
              {c.href && i < all.length - 1 ? (
                <Link href={c.href} className="transition hover:text-muted">
                  {c.label}
                </Link>
              ) : (
                <span aria-current={i === all.length - 1 ? "page" : undefined} className="text-muted">
                  {c.label}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
