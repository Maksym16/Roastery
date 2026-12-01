"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { tabContent } from "@/lib/motion";

/**
 * TODO(newsletter): there is no newsletter backend yet. Wire `onSubmit` to your
 * provider (Mailchimp, Klaviyo, Resend Audiences, …). Until then the form only
 * validates the email locally and shows the success state.
 */
export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
  };

  return (
    <div className="w-full max-w-md">
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.p
            key="done"
            variants={tabContent}
            initial="hidden"
            animate="show"
            exit="exit"
            role="status"
            className="flex items-center gap-3 rounded-full bg-cream/10 px-5 py-4 text-cream"
          >
            <Check size={18} className="text-caramel" aria-hidden /> You&apos;re on the list. Fresh news soon.
          </motion.p>
        ) : (
          <motion.form
            key="form"
            variants={tabContent}
            initial="hidden"
            animate="show"
            exit="exit"
            onSubmit={onSubmit}
            className="flex items-center gap-2 rounded-full bg-cream/10 p-1.5 ring-1 ring-cream/15 focus-within:ring-caramel"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-w-0 flex-1 bg-transparent px-4 text-cream placeholder:text-cream/50 focus:outline-none"
            />
            <button
              type="submit"
              className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-caramel px-5 text-sm font-semibold text-espresso transition hover:bg-cream active:scale-[0.97]"
            >
              Subscribe
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
