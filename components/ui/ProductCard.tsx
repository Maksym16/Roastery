"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Eye, Plus } from "lucide-react";
import { MouseEventHandler } from "react";

import { Product } from "@/types";
import Currency from "@/components/ui/Currency";
import RoastDot from "@/components/ui/RoastDot";
import usePreviewModal from "@/hooks/use-preview-modal";
import useCart from "@/hooks/use-cart";
import { cardHover, spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  className?: string;
}

export default function ProductCard({ product, priority, className }: ProductCardProps) {
  const previewModal = usePreviewModal();
  const addItem = useCart((s) => s.addItem);

  const onPreview: MouseEventHandler<HTMLButtonElement> = (e) => {
    e.preventDefault();
    e.stopPropagation();
    previewModal.onOpen(product);
  };

  const onAddToCart: MouseEventHandler<HTMLButtonElement> = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };

  const image = product.images?.[0]?.url;

  return (
    <motion.article
      whileHover={cardHover}
      transition={spring.snappy}
      className={cn(
        "group relative flex h-full flex-col rounded-panel bg-white/60 p-2.5 shadow-soft ring-1 ring-line/5 transition-shadow duration-500 hover:shadow-lift",
        className
      )}
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-espresso">
        {image && (
          <Image
            src={image}
            alt={`${product.name} coffee bag`}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, (min-width: 640px) 45vw, 92vw"
            className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.07]"
          />
        )}

        <span className="absolute left-3 top-3 z-10 rounded-full bg-cream/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-espresso backdrop-blur">
          {product.category?.name}
        </span>

        {/* Actions: always visible on touch, slide in on hover/focus for pointer devices */}
        <div
          className={cn(
            "absolute inset-x-3 bottom-3 z-10 flex gap-2 transition duration-500 ease-out-expo",
            "md:translate-y-[130%] md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100"
          )}
        >
          <button
            type="button"
            onClick={onAddToCart}
            className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-cream text-sm font-semibold text-espresso transition hover:bg-caramel active:scale-[0.97]"
          >
            <Plus size={16} aria-hidden /> Add to cart
          </button>
          <button
            type="button"
            onClick={onPreview}
            aria-label={`Quick view ${product.name}`}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/90 text-espresso transition hover:bg-cream active:scale-[0.97]"
          >
            <Eye size={17} aria-hidden />
          </button>
        </div>
      </div>

      {/* Meta */}
      <div className="flex flex-1 flex-col gap-2 px-2 pb-2 pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl leading-tight">
            {/* Stretched link makes the whole card clickable; buttons sit above it (z-10). */}
            <Link
              href={`/product/${product.id}`}
              className="after:absolute after:inset-0 after:rounded-panel after:content-['']"
            >
              {product.name}
            </Link>
          </h3>
          <Currency value={product.price} className="pt-0.5 font-semibold" />
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <RoastDot color={product.roastType?.value} />
            {product.roastType?.name}
          </span>
          {product.region?.name && <span aria-hidden>·</span>}
          {product.region?.name && <span>{product.region.name}</span>}
          {product.size?.value && <span aria-hidden>·</span>}
          {product.size?.value && <span>{product.size.value}</span>}
        </div>
      </div>
    </motion.article>
  );
}
