import type { Metadata } from "next";
import VisitUs from "@/components/sections/VisitUs";
import Placeholder from "@/components/ui/Placeholder";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { scaleIn } from "@/lib/motion";

export const metadata: Metadata = { title: "Visit the café" };

export default function VisitPage() {
  return (
    <>
      <VisitUs as="h1" />
      <section className="pb-24 sm:pb-32">
        <Stagger className="container-site grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4">
          {[
            { label: "Counter", tone: "espresso" as const },
            { label: "Window seats", tone: "caramel" as const },
            { label: "Roaster", tone: "sage" as const },
          ].map((p, i) => (
            <StaggerItem key={p.label} variants={scaleIn} className={i === 0 ? "col-span-2 md:col-span-1" : ""}>
              <Placeholder label={p.label} tone={p.tone} className="aspect-[4/5] rounded-card" />
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </>
  );
}
