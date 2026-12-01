"use client";

import { MouseEventHandler } from "react";
import { Plus } from "lucide-react";

import { Product } from "@/types";
import Currency from "@/components/ui/Currency";
import RoastDot from "@/components/ui/RoastDot";
import useCart from "@/hooks/use-cart";
import { cn } from "@/lib/utils";

interface InfoProps {
  data: Product;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Use h2 inside the quick-view modal, h1 on the product page */
  headingLevel?: "h1" | "h2";
  compact?: boolean;
}

/** Product purchase card: label, name, spec grid, packaging option, grey price bar with add button. */
export default function Info({ data, onClick, headingLevel = "h1", compact }: InfoProps) {
  const cart = useCart();
  const Heading = headingLevel;

  const onAddToCart: MouseEventHandler<HTMLButtonElement> = (event) => {
    if (onClick) {
      onClick(event);
      return;
    }
    event.stopPropagation();
    cart.addItem(data);
  };

  const specs = [
    {
      label: "Roasting",
      value: data?.roastType?.name && (
        <span className="inline-flex items-center gap-2">
          <RoastDot color={data.roastType.value} />
          {data.roastType.name}
        </span>
      ),
    },
    { label: "Country", value: data?.region?.name },
    { label: "Bean", value: data?.coffeeType?.name },
    { label: "Category", value: data?.category?.name },
  ].filter((s) => s.value);

  return (
    <div className={cn("overflow-hidden rounded-2xl bg-paper", !compact && "border border-line/10")}>
      <div className={cn("border-b border-line/10", compact ? "pb-6 pr-10" : "px-6 py-6 sm:px-12")}>
        {data?.region?.name && <p className="text-sm font-medium uppercase">{data.region.name}</p>}
        <Heading className={cn("mt-2 font-semibold leading-tight", compact ? "text-2xl" : "text-[clamp(1.5rem,2.4vw,2rem)]")}>
          {data.name}
        </Heading>
      </div>

      <dl className={cn("grid grid-cols-2 gap-x-6 gap-y-5 border-b border-line/10", compact ? "py-6" : "px-6 py-8 sm:px-12")}>
        {specs.map((s) => (
          <div key={s.label}>
            <dt className="text-[11px] uppercase text-muted">{s.label}:</dt>
            <dd className="mt-1 text-sm font-semibold">{s.value}</dd>
          </div>
        ))}
      </dl>

      {data?.size?.value && (
        <div className={cn("flex items-center justify-between gap-6 border-b border-line/10", compact ? "py-5" : "px-6 py-6 sm:px-12")}>
          <span className="text-xs font-bold uppercase">Packaging</span>
          <div className="flex rounded-lg border border-line/10 p-0.5" role="radiogroup" aria-label="Packaging">
            <span role="radio" aria-checked className="rounded-md bg-ink px-6 py-2 text-xs text-paper sm:px-8">
              {data.size.value}
            </span>
          </div>
        </div>
      )}

      <div className={cn("flex items-center justify-between gap-4 bg-[#F2F2F2]", compact ? "mt-6 rounded-xl px-5 py-5" : "px-6 py-8 sm:px-12")}>
        <Currency value={data?.price} className="text-2xl font-semibold" />
        <button
          type="button"
          onClick={onAddToCart}
          aria-label={`Add ${data.name} to cart`}
          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-paper transition hover:bg-ink/80 active:scale-95"
        >
          <Plus size={22} aria-hidden />
        </button>
      </div>
    </div>
  );
}
