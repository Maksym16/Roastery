"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Dialog } from "@headlessui/react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";

import Logo from "./Logo";
import CartButton from "./CartButton";
import { Category } from "@/types";
import { nav, site } from "@/lib/content";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Ruled header bar: [Search] — logo — [In cart (n) $total] [☰].
 * Transparent/white-on-dark over the home hero, black once scrolled there;
 * white with grey hairlines on every other page. The menu opens a full-screen
 * black overlay with the category index.
 */
export default function Header({ categories }: { categories: Category[] }) {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const closeMenu = useCallback(() => setMenu(false), []);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));
  useEffect(() => {
    setMenu(false);
    setSearch(false);
  }, [pathname]);

  const home = pathname === "/";
  const dark = home || menu;

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[70] rounded-lg bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[60] h-[var(--header-h)] border-b transition-colors duration-300",
          dark
            ? cn("border-paper/20 text-paper", scrolled || menu ? "bg-ink" : "bg-transparent")
            : "border-line/10 bg-paper text-ink"
        )}
      >
        <div className={cn("flex h-full", dark ? "frame-dark" : "frame")}>
          <button
            type="button"
            onClick={() => setSearch(true)}
            className={cn(
              "flex items-center gap-2 border-r px-4 text-xs font-medium uppercase tracking-[0.08em] transition hover:opacity-60 sm:px-6",
              dark ? "border-paper/20" : "border-line/10"
            )}
          >
            <Search size={16} className="sm:hidden" aria-hidden />
            <span className="sr-only sm:not-sr-only">Search</span>
          </button>

          <div className="flex flex-1 items-center justify-center">
            <Logo tone={dark ? "light" : "dark"} />
          </div>

          <CartButton
            className={cn("border-l", dark ? "border-paper/20" : "border-line/10")}
          />
          <button
            type="button"
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-controls="site-menu"
            aria-label={menu ? "Close menu" : "Open menu"}
            className={cn(
              "relative flex w-16 items-center justify-center border-l sm:w-20",
              dark ? "border-paper/20" : "border-line/10"
            )}
          >
            <span aria-hidden className={cn("absolute h-px w-7 bg-current transition duration-300", menu ? "rotate-45" : "-translate-y-[3px]")} />
            <span aria-hidden className={cn("absolute h-px w-7 bg-current transition duration-300", menu ? "-rotate-45" : "translate-y-[3px]")} />
          </button>
        </div>
      </header>

      <MenuOverlay open={menu} onClose={closeMenu} categories={categories} />
      <SearchOverlay open={search} onClose={() => setSearch(false)} />
    </>
  );
}

/**
 * Not a Headless UI Dialog on purpose: a Dialog makes the header inert, and the
 * header's ☰/✕ button is the toggle. We handle Esc, scroll lock and focus here.
 */
function MenuOverlay({ open, onClose, categories }: { open: boolean; onClose: () => void; categories: Category[] }) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const item = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: ease.outExpo } },
  };
  return (
    <AnimatePresence>
      {open && (
        <motion.nav
            ref={panel}
            id="site-menu"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink pt-[var(--header-h)] text-paper"
          >
            <motion.div
              className="frame-dark grid flex-1 gap-12 px-5 py-10 sm:px-8 lg:grid-cols-[1.2fr_1fr_1fr] lg:py-16"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } } }}
            >
              <ul className="space-y-2">
                <motion.li variants={item}>
                  <Link href="/shop" onClick={onClose} className="text-3xl font-medium uppercase leading-tight tracking-[0.12em] transition hover:opacity-60 sm:text-4xl">
                    All products
                  </Link>
                </motion.li>
                {categories.map((c) => (
                  <motion.li key={c.id} variants={item}>
                    <Link href={`/category/${c.id}`} onClick={onClose} className="text-3xl font-medium uppercase leading-tight tracking-[0.12em] transition hover:opacity-60 sm:text-4xl">
                      {c.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <ul className="grid content-start gap-x-10 gap-y-6 sm:grid-cols-2 lg:col-span-2">
                {[{ href: "/", label: "Home" }, ...nav, { href: "/cart", label: "Cart" }].map((n) => (
                  <motion.li key={n.href} variants={item}>
                    <Link href={n.href} onClick={onClose} className="text-sm font-medium uppercase tracking-[0.16em] transition hover:opacity-60">
                      {n.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.p variants={item} className="self-end text-xs font-medium uppercase italic tracking-[0.1em] text-accent lg:col-span-3">
                Roasted weekly · Shipped fresh
              </motion.p>
            </motion.div>
            <div className="border-t border-paper/20">
              <div className="frame-dark grid text-xs uppercase tracking-[0.12em] sm:grid-cols-4">
                <a href={site.social.instagram} target="_blank" rel="noreferrer" className="flex h-16 items-center justify-center hover:bg-paper/10">Instagram</a>
                <a href={`mailto:${site.email}`} className="flex h-16 items-center justify-center normal-case tracking-normal hover:bg-paper/10">{site.email}</a>
                <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="flex h-16 items-center justify-center hover:bg-paper/10">{site.phone}</a>
                <a href={site.address.mapsUrl} target="_blank" rel="noreferrer" className="flex h-16 flex-col justify-center border-paper/20 px-6 hover:bg-paper/10 sm:border-l">
                  <span className="font-bold">{site.address.line1}</span>
                  <span>Get directions</span>
                </a>
              </div>
            </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const term = q.trim();
    router.push(term ? `/shop?q=${encodeURIComponent(term)}` : "/shop");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <Dialog static open={open} onClose={onClose} className="relative z-[70]">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-ink/50" aria-hidden />
          <Dialog.Panel
            as={motion.div}
            initial={{ y: "-100%" }}
            animate={{ y: 0, transition: { duration: 0.45, ease: ease.outExpo } }}
            exit={{ y: "-100%", transition: { duration: 0.25 } }}
            className="fixed inset-x-0 top-0 border-b border-line/10 bg-paper"
          >
            <Dialog.Title className="sr-only">Search products</Dialog.Title>
            <form onSubmit={submit} className="frame flex h-[var(--header-h)] items-center gap-3 px-4 sm:px-6">
              <Search size={18} className="shrink-0 text-muted" aria-hidden />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search coffee, origin…"
                aria-label="Search products"
                className="h-full min-w-0 flex-1 bg-transparent text-lg focus:outline-none"
              />
              <button type="submit" aria-label="Search" className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-paper">
                <ArrowRight size={18} aria-hidden />
              </button>
              <button type="button" onClick={onClose} aria-label="Close search" className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink">
                <X size={18} aria-hidden />
              </button>
            </form>
          </Dialog.Panel>
        </Dialog>
      )}
    </AnimatePresence>
  );
}
