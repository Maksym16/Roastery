import type { Metadata } from "next";
import VisitUs from "@/components/sections/VisitUs";
import Image from "next/image";
import { media } from "@/lib/content";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { scaleIn } from "@/lib/motion";

export const metadata: Metadata = { title: "Visit the roastery" };

export default function VisitPage() {
  return (
    <>
      <VisitUs as="h1" />
      <section className="pb-24 sm:pb-32">
        <Stagger className="container-site grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4">
          {media.visit.map((p, i) => (
            <StaggerItem key={p.label} variants={scaleIn} className={i === 0 ? "col-span-2 md:col-span-1" : ""}>
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-paper-deep">
                  <Image
                    src={`${p.src}?auto=format&fit=crop&w=800&q=70`}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out-expo hover:scale-105"
                  />
                </div>
                <figcaption className="mt-3 text-xs font-medium uppercase tracking-[0.1em] text-muted">{p.label}</figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </>
  );
}
