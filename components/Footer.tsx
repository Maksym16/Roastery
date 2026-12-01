import Link from "next/link";
import { Instagram, Mail } from "lucide-react";
import Logo from "@/components/layout/Logo";
import { Category } from "@/types";
import { footerNav, hours, site } from "@/lib/content";

const link = "text-xs font-bold uppercase leading-8 transition hover:opacity-60";

export default function Footer({ categories = [] }: { categories?: Category[] }) {
  return (
    <footer className="bg-ink text-paper">
      <div className="container-site pt-24">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
          <Logo tone="light" stacked />

          {footerNav.map((col, i) => (
            <ul key={i}>
              {col.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={link}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}

          <ul>
            {categories.slice(0, 5).map((c) => (
              <li key={c.id}>
                <Link href={`/category/${c.id}`} className={link}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="space-y-2 text-xs leading-6">
            <p>
              {site.address.line1}, {site.address.line2}
            </p>
            <a href={site.address.mapsUrl} target="_blank" rel="noreferrer" className="block underline underline-offset-2 hover:no-underline">
              Get directions
            </a>
            <p className="text-paper/50">
              {hours[0].days} {hours[0].time}
            </p>
            <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="block underline underline-offset-2 hover:no-underline">
              {site.phone}
            </a>
            <div className="flex gap-4 pt-2">
              <a href={`mailto:${site.email}`} aria-label="Email us" className="transition hover:opacity-60">
                <Mail size={20} aria-hidden />
              </a>
              <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="transition hover:opacity-60">
                <Instagram size={20} aria-hidden />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-col items-start justify-between gap-4 border-t border-paper/20 py-12 text-sm sm:flex-row sm:items-center lg:py-24">
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="text-xs uppercase tracking-[0.1em] text-paper/50">Roasted weekly · Shipped fresh</p>
        </div>
      </div>
    </footer>
  );
}
