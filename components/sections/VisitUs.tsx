import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { hours, site } from "@/lib/content";
import { scaleIn } from "@/lib/motion";

/** Stylised map. PLACEHOLDER: replace with a static map image or a lazy-loaded embed. */
function MapArt() {
  return (
    <div className="relative h-full min-h-[22rem] overflow-hidden rounded-panel bg-[#E8DECF]" role="img" aria-label={`Map showing ${site.address.line1}`}>
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 600 500" aria-hidden>
        <rect width="600" height="500" fill="#E8DECF" />
        <path d="M0 330 C140 300 260 360 600 290 L600 500 L0 500Z" fill="#D9DFCF" />
        <g stroke="#F7F1E8" strokeWidth="18" fill="none" strokeLinecap="round">
          <path d="M-20 120 L620 180" />
          <path d="M140 -20 L210 520" />
          <path d="M380 -20 L330 520" />
          <path d="M-20 400 L620 360" />
        </g>
        <g stroke="#F7F1E8" strokeWidth="7" fill="none" opacity="0.9">
          <path d="M-20 250 L620 260" />
          <path d="M480 -20 L520 520" />
          <path d="M40 -20 L70 520" />
        </g>
        <circle cx="270" cy="210" r="70" fill="#C08552" opacity="0.12" />
      </svg>
      {/* Pin */}
      <div className="absolute left-[45%] top-[42%] -translate-x-1/2 -translate-y-full">
        <span className="absolute left-1/2 top-full h-4 w-4 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-caramel/60 motion-reduce:animate-none" />
        <div className="relative flex items-center gap-2 rounded-full bg-espresso py-2 pl-2 pr-4 text-sm font-medium text-cream shadow-lift">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-caramel text-espresso">
            <MapPin size={15} aria-hidden />
          </span>
          The Roastery
        </div>
      </div>
      <span className="absolute bottom-3 left-3 rounded-full bg-black/35 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-white/90">
        Placeholder · Map
      </span>
    </div>
  );
}

export default function VisitUs({ as = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section className="section">
      <div className="container-site grid-12 gap-y-12">
        <div className="col-span-4 sm:col-span-8 lg:col-span-5">
          <SectionHeading
            as={as}
            immediate={as === "h1"}
            eyebrow="Visit us"
            title={["Pull up", <>a <em>chair.</em></>]}
            intro="Our café sits right next to the roaster, so you can smell what's coming out of the drum. Stay for a pour over or grab beans on your way."
          />

          <Reveal className="mt-10 space-y-6">
            <div className="flex gap-4">
              <MapPin className="mt-1 shrink-0 text-caramel-ink" size={20} aria-hidden />
              <address className="not-italic leading-relaxed">
                {site.address.line1}
                <br />
                {site.address.line2}
              </address>
            </div>
            <div className="flex gap-4">
              <Clock className="mt-1 shrink-0 text-caramel-ink" size={20} aria-hidden />
              <dl className="w-full max-w-sm space-y-2">
                {hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-6 border-b border-line/10 pb-2">
                    <dt className="text-muted">{h.days}</dt>
                    <dd className="font-medium tabular-nums">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="flex gap-4">
              <Phone className="mt-1 shrink-0 text-caramel-ink" size={20} aria-hidden />
              <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="underline-offset-4 hover:underline">
                {site.phone}
              </a>
            </div>
          </Reveal>

          <Reveal className="mt-10">
            <ButtonLink href={site.address.mapsUrl} target="_blank" rel="noreferrer">
              Get directions <ArrowUpRight size={16} aria-hidden />
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal variants={scaleIn} className="col-span-4 sm:col-span-8 lg:col-span-6 lg:col-start-7">
          <MapArt />
        </Reveal>
      </div>
    </section>
  );
}
