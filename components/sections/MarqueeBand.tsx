import Marquee from "@/components/motion/Marquee";
import { marqueeItems } from "@/lib/content";

export default function MarqueeBand() {
  return (
    <section aria-label="What we stand for" className="relative -rotate-1 bg-espresso py-5 sm:py-7">
      <Marquee items={marqueeItems} className="font-display text-3xl italic text-cream sm:text-5xl" duration={45} />
    </section>
  );
}
