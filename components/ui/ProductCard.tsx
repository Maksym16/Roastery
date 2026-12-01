"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { MouseEventHandler } from "react";

import { Product } from "@/types";
import Currency from "@/components/ui/Currency";
import Field from "@/components/ui/Field";
import RoastDot from "@/components/ui/RoastDot";
import usePreviewModal from "@/hooks/use-preview-modal";
import useCart from "@/hooks/use-cart";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  className?: string;
}

/**
 * Catalog tile: info button + roast field, product shot, origin + name, spec
 * fields, then a grey price bar with the add-to-cart button.
 */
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
    <article className={cn("group relative flex h-full flex-col bg-paper", className)}>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-6">
        {/* Top row */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPreview}
            aria-label={`Quick view ${product.name}`}
            className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#3a3a3a] font-serif text-sm transition hover:bg-ink hover:text-paper"
          >
            i
          </button>
          {product.roastType?.name && (
            <Field label="Roasting" className="w-full max-w-[420px]">
              <span className="inline-flex items-center gap-2">
                <RoastDot color={product.roastType.value} />
                {product.roastType.name}
              </span>
            </Field>
          )}
        </div>

        {/* Product shot */}
        <div className="relative mx-auto my-6 aspect-square w-full max-w-[260px] flex-grow">
          {image && (
            <Image
              src={image}
              alt={`${product.name} coffee bag`}
              fill
              priority={priority}
              sizes="260px"
              className="object-contain transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
            />
          )}
        </div>

        {/* Name + specs */}
        <div className="flex flex-col gap-2">
          {product.region?.name && <p className="text-base font-medium uppercase leading-6">{product.region.name}</p>}
          <h3 className="line-clamp-2 text-2xl font-semibold leading-8">
            {/* Stretched link: the whole tile opens the product; buttons sit above it (z-10). */}
            <Link href={`/product/${product.id}`} className="after:absolute after:inset-0 after:content-['']">
              {product.name}
            </Link>
          </h3>
          <div className="mt-2 flex gap-2">
            {product.size?.value && (
              <Field label="Packaging" className="flex-1 sm:max-w-[200px]">
                {product.size.value}
              </Field>
            )}
            {product.coffeeType?.name && (
              <Field label="Bean" className="flex-1 sm:max-w-[200px]">
                {product.coffeeType.name}
              </Field>
            )}
          </div>
        </div>
      </div>

      {/* Price bar */}
      <div className="flex items-center justify-between gap-3 bg-[#F2F2F2] px-4 py-5">
        <div>
          <Currency value={product.price} className="block text-2xl font-bold leading-7" />
          <span className="text-xs text-muted">{product.category?.name}</span>
        </div>
        <button
          type="button"
          onClick={onAddToCart}
          aria-label={`Add ${product.name} to cart`}
          className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-paper transition hover:bg-ink/80 active:scale-95"
        >
          <Plus size={22} aria-hidden />
        </button>
      </div>
    </article>
  );
}
