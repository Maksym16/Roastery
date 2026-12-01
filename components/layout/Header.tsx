"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "@headlessui/react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, Menu as MenuIcon, X } from "lucide-react";
import { useEffect, useState } from "react";

import Logo from "./Logo";
import CartButton from "./CartButton";
import { nav, site } from "@/lib/content";
import { backdrop, ease, spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[70] rounded-full bg-espresso px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5">
        <div
          className={cn(
            "mx-auto flex max-w-site items-center justify-between rounded-full px-4 transition-all duration-500 ease-out-expo sm:px-6",
            scrolled
              ? "h-14 bg-cream/75 shadow-soft ring-1 ring-line/10 backdrop-blur-xl backdrop-saturate-150"
              : "h-16 bg-transparent"
          )}
        >
          <Logo className={cn("origin-left transition-transform duration-500 ease-out-expo", scrolled && "scale-[0.92]")} />

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "relative isolate block rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      isActive(item.href) ? "text-cream" : "text-espresso hover:text-caramel-ink"
                    )}
                  >
                    {isActive(item.href) && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={spring.snappy}
                        className="absolute inset-0 -z-10 rounded-full bg-espresso"
                      />
                    )}
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <CartButton />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-line/15 transition active:scale-[0.97] md:hidden"
            >
              <MenuIcon size={20} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} isActive={isActive} />
    </>
  );
}

function MobileMenu({ open, onClose, isActive }: { open: boolean; onClose: () => void; isActive: (h: string) => boolean }) {
  return (
    <AnimatePresence>
      {open && (
        <Dialog static open={open} onClose={onClose} className="relative z-50 md:hidden">
          <motion.div
            variants={backdrop}
            initial="hidden"
            animate="show"
            exit="exit"
            className="fixed inset-0 bg-espresso/30 backdrop-blur-md"
            aria-hidden
          />
          <Dialog.Panel
            as={motion.div}
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0, transition: spring.soft }}
            exit={{ opacity: 0, scale: 0.97, y: -8, transition: { duration: 0.2, ease: ease.inOut } }}
            className="fixed inset-x-3 top-3 flex origin-top flex-col rounded-panel bg-espresso p-6 text-cream shadow-lift"
          >
            <div className="flex items-center justify-between">
              <Dialog.Title className="eyebrow text-caramel">Menu</Dialog.Title>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 transition hover:bg-cream/20"
              >
                <X size={20} aria-hidden />
              </button>
            </div>
            <motion.ul
              className="mt-8 flex flex-col"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } } }}
            >
              {[{ href: "/", label: "Home" }, ...nav].map((item) => (
                <motion.li
                  key={item.href}
                  variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: ease.outExpo } } }}
                  className="border-b border-cream/10"
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between py-4 font-display text-4xl",
                      isActive(item.href) && item.href !== "/" ? "text-caramel" : "text-cream"
                    )}
                  >
                    {item.label}
                    <ArrowUpRight size={22} className="text-cream/40" aria-hidden />
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
            <div className="mt-8 text-sm text-cream/70">
              <p>{site.address.line1}, {site.address.line2}</p>
              <a href={`mailto:${site.email}`} className="mt-1 block underline-offset-4 hover:underline">
                {site.email}
              </a>
            </div>
          </Dialog.Panel>
        </Dialog>
      )}
    </AnimatePresence>
  );
}
