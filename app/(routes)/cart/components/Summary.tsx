"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";
import { Lock } from "lucide-react";

import Button from "@/components/ui/Button";
import Currency from "@/components/ui/Currency";
import useCart from "@/hooks/use-cart";

const Summary = () => {
  const searchParams = useSearchParams();
  const items = useCart((state) => state.items);
  const removeAll = useCart((state) => state.removeAll);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (searchParams.get("success")) {
      toast.success("Payment completed.");
      removeAll();
    }
    if (searchParams.get("canceled")) {
      toast.error("Something went wrong");
    }
  }, [removeAll, searchParams]);

  const totalPrice = items.reduce((total, item) => total + Number(item.price), 0);

  const onCheckout = async () => {
    try {
      setLoading(true);
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/checkout`, {
        productIds: items.map((item) => item.id),
      });
      window.location = res.data.url;
    } catch {
      toast.error("Couldn't start checkout. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="mt-12 rounded-panel bg-espresso p-6 text-cream sm:p-8 lg:sticky lg:top-28 lg:col-span-5 lg:mt-0">
      <h2 className="font-display text-3xl">Order summary</h2>
      <dl className="mt-8 space-y-4 text-sm">
        <div className="flex justify-between text-cream/75">
          <dt>Items</dt>
          <dd>{items.length}</dd>
        </div>
        <div className="flex justify-between text-cream/75">
          <dt>Shipping</dt>
          <dd>Calculated at checkout</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-cream/15 pt-4">
          <dt className="text-base font-medium">Order total</dt>
          <dd>
            <Currency value={String(totalPrice)} className="font-display text-3xl" />
          </dd>
        </div>
      </dl>
      <Button
        variant="light"
        size="lg"
        onClick={onCheckout}
        disabled={items.length === 0 || loading}
        className="mt-8 w-full"
      >
        <Lock size={16} aria-hidden /> {loading ? "Redirecting…" : "Checkout"}
      </Button>
    </div>
  );
};

export default Summary;
