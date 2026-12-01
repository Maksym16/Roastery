"use client";

import { Dialog } from "@headlessui/react";
import { AnimatePresence, motion } from "motion/react";
import { SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";

import Button from "@/components/ui/Button";
import { backdrop, spring } from "@/lib/motion";
import { RoastType, Size } from "@/types";
import Filter from "./Filter";

interface MobileFiltersProps {
  sizes: Size[];
  roastTypes: RoastType[];
}

const MobileFilters: React.FC<MobileFiltersProps> = ({ sizes, roastTypes }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)} className="lg:hidden">
        <SlidersHorizontal size={16} aria-hidden /> Filters
      </Button>
      <AnimatePresence>
        {open && (
          <Dialog static open={open} as="div" className="relative z-50 lg:hidden" onClose={() => setOpen(false)}>
            <motion.div variants={backdrop} initial="hidden" animate="show" exit="exit" className="fixed inset-0 bg-espresso/30 backdrop-blur-md" aria-hidden />
            <Dialog.Panel
              as={motion.div}
              initial={{ x: "100%" }}
              animate={{ x: 0, transition: spring.soft }}
              exit={{ x: "100%", transition: { duration: 0.25 } }}
              className="fixed inset-y-3 right-3 flex w-[calc(100%-1.5rem)] max-w-sm flex-col overflow-y-auto rounded-panel bg-cream p-6 shadow-lift"
            >
              <div className="mb-8 flex items-center justify-between">
                <Dialog.Title className="font-display text-3xl">Filters</Dialog.Title>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close filters"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-cream-deep transition hover:bg-espresso hover:text-cream"
                >
                  <X size={18} aria-hidden />
                </button>
              </div>
              <Filter valueKey="sizeId" name="Size" data={sizes} />
              <Filter valueKey="roastTypeId" name="Roast level" data={roastTypes} />
              <Button className="mt-auto w-full" onClick={() => setOpen(false)}>
                Show results
              </Button>
            </Dialog.Panel>
          </Dialog>
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileFilters;
