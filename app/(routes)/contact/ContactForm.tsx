"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Send } from "lucide-react";
import { useState } from "react";
import Button from "@/components/ui/Button";
import { site } from "@/lib/content";
import { tabContent } from "@/lib/motion";

const field =
  "w-full rounded-card bg-white/70 px-4 py-3.5 text-espresso ring-1 ring-inset ring-line/15 transition placeholder:text-muted/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-caramel-ink";

/**
 * TODO(contact): no form backend exists yet. Until one is wired up (e.g. a
 * route handler that sends via Resend/Postmark), submitting opens the visitor's
 * email client with the message pre-filled, so nothing is silently lost.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`[${data.get("topic")}] from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sent ? (
        <motion.div key="sent" variants={tabContent} initial="hidden" animate="show" exit="exit" role="status" className="rounded-panel bg-sage-soft p-8">
          <Check className="text-espresso" aria-hidden />
          <p className="mt-4 font-display text-3xl">Thanks, your email is ready to send.</p>
          <p className="mt-2 text-muted">If your mail app didn&apos;t open, write to us at {site.email}.</p>
          <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
            Write another
          </Button>
        </motion.div>
      ) : (
        <motion.form key="form" variants={tabContent} initial="hidden" animate="show" exit="exit" onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium">Name</label>
            <input id="name" name="name" required autoComplete="name" className={field} />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium">Email</label>
            <input id="email" name="email" type="email" required autoComplete="email" className={field} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="topic" className="mb-2 block text-sm font-medium">Topic</label>
            <select id="topic" name="topic" className={field} defaultValue="General">
              <option>General</option>
              <option>Online order</option>
              <option>Wholesale</option>
              <option>Events &amp; catering</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className="mb-2 block text-sm font-medium">Message</label>
            <textarea id="message" name="message" required rows={6} className={field} />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" size="lg">
              Send message <Send size={16} aria-hidden />
            </Button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
