"use client";

import { formatter } from "@/lib/utils";
import { cn } from "@/lib/utils";

// Formatting is deterministic (fixed locale + currency), so no mount guard is needed.
export default function Currency({ value, className }: { value: string | number; className?: string }) {
  return <span className={cn("tabular-nums", className)}>{formatter.format(Number(value))}</span>;
}
