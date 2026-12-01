import { cn } from "@/lib/utils";

/**
 * PLACEHOLDER image tile. Renders a warm gradient + a visible label so it's
 * obvious in review what still needs real photography. Replace each usage with
 * <Image src=… alt=… fill sizes=… className="object-cover" />.
 */
export default function Placeholder({
  label,
  className,
  tone = "caramel",
}: {
  label: string;
  className?: string;
  tone?: "caramel" | "espresso" | "sage";
}) {
  const tones = {
    caramel: "from-[#D9A574] via-[#C08552] to-[#8A5A2B]",
    espresso: "from-[#5A3E2B] via-[#3D2C21] to-[#2B1D14]",
    sage: "from-[#C9D1BC] via-[#9AA88A] to-[#6F7F5E]",
  };
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={cn("relative overflow-hidden bg-gradient-to-br", tones[tone], className)}
    >
      <div className="absolute -right-1/4 -top-1/4 h-3/4 w-3/4 rounded-full bg-white/10 blur-2xl" aria-hidden />
      <div className="absolute -bottom-1/4 -left-1/4 h-2/3 w-2/3 rounded-full bg-black/10 blur-2xl" aria-hidden />
      <span className="absolute bottom-3 left-3 rounded-full bg-black/35 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-white/90 backdrop-blur">
        Placeholder · {label}
      </span>
    </div>
  );
}
