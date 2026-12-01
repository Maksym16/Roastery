"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { X } from "lucide-react";

import { Product } from "@/types";
import Currency from "@/components/ui/Currency";
import RoastDot from "@/components/ui/RoastDot";
import useCart from "@/hooks/use-cart";
import { ease } from "@/lib/motion";

export default function CartItem({ data }: { data: Product }) {
  const cart = useCart();

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: ease.outExpo } }}
      exit={{ opacity: 0, x: -24, transition: { duration: 0.25 } }}
      className="flex gap-5 border-b border-line/10 py-6"
    >
      <Link href={`/product/${data.id}`} className="relative h-28 w-24 shrink-0 overflow-hidden rounded-card bg-espresso sm:h-36 sm:w-32">
        <Image fill src={data.images[0].url} alt={`${data.name} coffee bag`} sizes="128px" className="object-cover" />
      </Link>
      <div className="flex flex-1 flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Link href={`/product/${data.id}`} className="font-display text-2xl leading-tight hover:text-caramel-ink">
              {data.name}
            </Link>
            <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <RoastDot color={data.roastType?.value} /> {data.roastType?.name}
              </span>
              <span aria-hidden>·</span>
              <span>{data.region?.name}</span>
              <span aria-hidden>·</span>
              <span>{data.size?.name}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => cart.removeItem(data.id)}
            aria-label={`Remove ${data.name} from cart`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream-deep transition hover:bg-espresso hover:text-cream"
          >
            <X size={15} aria-hidden />
          </button>
        </div>
        <Currency value={data.price} className="text-lg font-semibold" />
      </div>
    </motion.li>
  );
}
