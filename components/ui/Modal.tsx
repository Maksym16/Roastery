"use client";

import { Dialog } from "@headlessui/react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { backdrop, modalPanel } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  className?: string;
}

/**
 * Headless UI handles focus trap, Esc and scroll-lock; Motion handles
 * enter/exit (Dialog is `static` so AnimatePresence controls unmounting).
 */
export default function Modal({ open, onClose, children, title, className }: ModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <Dialog static open={open} onClose={onClose} className="relative z-50">
          <motion.div
            variants={backdrop}
            initial="hidden"
            animate="show"
            exit="exit"
            className="fixed inset-0 bg-espresso/40 backdrop-blur-md"
            aria-hidden
          />
          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-end justify-center p-3 sm:items-center sm:p-6">
              <Dialog.Panel
                as={motion.div}
                variants={modalPanel}
                initial="hidden"
                animate="show"
                exit="exit"
                className={cn(
                  "relative w-full max-w-4xl overflow-hidden rounded-panel bg-cream p-5 shadow-lift sm:p-8",
                  className
                )}
              >
                {title && <Dialog.Title className="sr-only">{title}</Dialog.Title>}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-cream-deep text-espresso transition duration-300 ease-out-expo hover:rotate-90 hover:bg-espresso hover:text-cream"
                >
                  <X size={18} />
                </button>
                {children}
              </Dialog.Panel>
            </div>
          </div>
        </Dialog>
      )}
    </AnimatePresence>
  );
}
