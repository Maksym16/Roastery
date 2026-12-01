"use client";

import { AnimatePresence, motion } from "motion/react";
import { Suspense, useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";

import useCart from "@/hooks/use-cart";
import { ButtonLink } from "@/components/ui/Button";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SectionBar from "@/components/ui/SectionBar";
import CartItem from "./components/CartItem";
import Summary from "./components/Summary";

const CartPage = () => {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);
  const cart = useCart();

  return (
    <>
      <Breadcrumbs items={[{ label: "Cart" }]} />
      <SectionBar as="h1" title="Shopping cart" />
    <section className="pb-24 pt-10 sm:pb-32">
      <div className="frame px-4 sm:px-6">

        {isMounted && (
          <div className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12">
            <div className="lg:col-span-7">
              {cart.items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-start gap-6 rounded-panel bg-paper-deep/70 p-8"
                >
                  <ShoppingBag className="text-accent-ink" aria-hidden />
                  <p className="font-display text-3xl">Your cart is empty.</p>
                  <ButtonLink href="/shop">Browse beans</ButtonLink>
                </motion.div>
              ) : (
                <ul className="border-t border-line/10">
                  <AnimatePresence initial={false}>
                    {cart.items.map((item) => (
                      <CartItem key={item.id} data={item} />
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>
            {/* useSearchParams in Summary needs a Suspense boundary */}
            {/* Summary stays mounted when empty: it also handles the ?success / ?canceled return from checkout */}
            <div className={cart.items.length === 0 ? "hidden" : "contents"}>
              <Suspense>
                <Summary />
              </Suspense>
            </div>
          </div>
        )}
      </div>
    </section>
    </>
  );
};

export default CartPage;
