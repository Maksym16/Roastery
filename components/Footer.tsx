import Link from "next/link";
import Logo from "@/components/layout/Logo";
import Newsletter from "@/components/sections/Newsletter";
import { Reveal } from "@/components/motion/Reveal";
import { hours, nav, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="overflow-hidden rounded-panel bg-espresso text-cream">
        <div className="container-site py-16 sm:py-20">
          <div className="grid-12 gap-y-14">
            <Reveal className="col-span-4 sm:col-span-8 lg:col-span-6">
              <p className="eyebrow text-caramel">Newsletter</p>
              <h2 className="mt-4 font-display text-display-md">
                New roasts, <em className="italic text-caramel">first.</em>
              </h2>
              <p className="mt-4 max-w-md text-cream/70">
                One email when a new origin lands. Brew guides and subscriber-only offers, never spam.
              </p>
              <div className="mt-8">
                <Newsletter />
              </div>
            </Reveal>

            <div className="col-span-2 sm:col-span-3 lg:col-span-2 lg:col-start-8">
              <p className="eyebrow text-cream/50">Explore</p>
              <ul className="mt-5 space-y-3">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="text-cream/85 transition hover:text-caramel">
                      {n.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/cart" className="text-cream/85 transition hover:text-caramel">
                    Cart
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-5 lg:col-span-3">
              <p className="eyebrow text-cream/50">Visit</p>
              <address className="mt-5 not-italic leading-relaxed text-cream/85">
                {site.address.line1}
                <br />
                {site.address.line2}
              </address>
              <ul className="mt-4 space-y-1 text-sm text-cream/70">
                {hours.map((h) => (
                  <li key={h.days}>
                    {h.days}: {h.time}
                  </li>
                ))}
              </ul>
              <a href={`mailto:${site.email}`} className="mt-4 block text-cream/85 underline-offset-4 hover:text-caramel hover:underline">
                {site.email}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10">
          <div className="container-site flex flex-col items-start justify-between gap-6 py-8 sm:flex-row sm:items-center">
            <Logo tone="light" />
            <p className="text-sm text-cream/60">&copy; {new Date().getFullYear()} CoffeeShop, Inc. All rights reserved.</p>
          </div>
        </div>
        {/* Oversized wordmark */}
        <p aria-hidden className="pointer-events-none -mb-[0.18em] select-none whitespace-nowrap text-center font-display text-[18.5vw] leading-none tracking-tighter text-cream/[0.06]">
          The Roastery
        </p>
      </div>
    </footer>
  );
}
