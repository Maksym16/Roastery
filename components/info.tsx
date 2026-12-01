"use client";

import { MouseEventHandler } from "react";
import { ShoppingBag } from "lucide-react";

import { Product } from "@/types";
import Currency from "@/components/ui/Currency";
import Button from "@/components/ui/Button";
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

  const notes = data?.description?.split("- ").filter((s) => s.trim().length) ?? [];

  const specs = [
    { label: "Roast", value: (<span className="inline-flex items-center gap-2"><RoastDot color={data?.roastType?.value} className="h-3 w-3" />{data?.roastType?.name}</span>) },
    { label: "Origin", value: data?.region?.name },
    { label: "Size", value: data?.size ? `${data.size.name} · ${data.size.value}` : undefined },
    { label: "Category", value: data?.category?.name },
  ].filter((s) => s.value);

  return (
    <div className="flex flex-col">
      <p className="eyebrow">{data?.category?.name}</p>
      <Heading className={cn("mt-3 font-display leading-[0.95] tracking-tight", compact ? "text-display-sm" : "text-display-md")}>
        {data.name}
      </Heading>
      <Currency value={data?.price} className="mt-4 text-2xl font-semibold" />

      <div className="mt-6 space-y-2 text-base leading-relaxed text-muted">
        {notes.map((item) => (
          <p key={item}>{item.trim()}</p>
        ))}
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-card bg-line/10 ring-1 ring-line/10">
        {specs.map((s) => (
          <div key={s.label} className="bg-cream p-4">
            <dt className="text-xs uppercase tracking-wider text-muted">{s.label}</dt>
            <dd className="mt-1 text-sm font-medium">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8">
        <Button size="lg" onClick={onAddToCart} className="w-full sm:w-auto">
          <ShoppingBag size={18} aria-hidden />
          Add to cart
        </Button>
      </div>
    </div>
  );
}
