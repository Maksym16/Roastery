"use client";

import { useRouter, useSearchParams } from "next/navigation";
import qs from "query-string";
import { motion } from "motion/react";

import RoastDot from "@/components/ui/RoastDot";
import { cn } from "@/lib/utils";
import { spring } from "@/lib/motion";
import { RoastType, Size } from "@/types";

interface FilterProps {
  data: (Size | RoastType)[];
  name: string;
  valueKey: string;
}

const Filter: React.FC<FilterProps> = ({ data, name, valueKey }) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const selectedValue = searchParams.get(valueKey);

  const handleClick = (id: string) => {
    const current = qs.parse(searchParams.toString());
    const query = { ...current, [valueKey]: current[valueKey] === id ? null : id };
    const url = qs.stringifyUrl({ url: window.location.href, query }, { skipNull: true });
    router.push(url, { scroll: false });
  };

  return (
    <fieldset className="mb-8 last:mb-0">
      <legend className="eyebrow mb-4">{name}</legend>
      <div className="flex flex-wrap gap-2">
        {data.map((filter) => {
          const active = selectedValue === filter.id;
          const isRoast = valueKey === "roastTypeId";
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={active}
              onClick={() => handleClick(filter.id)}
              className={cn(
                "relative isolate inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-sm font-medium transition-colors active:scale-[0.97]",
                active ? "text-cream" : "text-espresso ring-1 ring-inset ring-line/15 hover:ring-line/40"
              )}
            >
              {active && (
                <motion.span layoutId={`cat-filter-${valueKey}`} transition={spring.snappy} className="absolute inset-0 -z-10 rounded-full bg-espresso" />
              )}
              {isRoast && <RoastDot color={filter.value} />}
              {filter.name}
              {!isRoast && <span className={active ? "text-cream/70" : "text-muted"}>{filter.value}</span>}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
};

export default Filter;
