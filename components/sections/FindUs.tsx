import { ArrowUpRight } from "lucide-react";
import { hours, site } from "@/lib/content";

/** Stylised greyscale street map. PLACEHOLDER: swap for a static map image of the real address. */
function MapArt() {
  return (
    <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1440 560" aria-hidden>
      <rect width="1440" height="560" fill="#E9E9E9" />
      <g fill="#DDDDDD">
        {Array.from({ length: 64 }).map((_, i) => {
          const x = (i % 16) * 92 + ((i * 37) % 23);
          const y = Math.floor(i / 16) * 140 + ((i * 53) % 31);
          return <rect key={i} x={x} y={y} width={46 + ((i * 17) % 30)} height={34 + ((i * 29) % 40)} rx="3" transform={`rotate(${(i % 3) * 6 - 18} ${x} ${y})`} />;
        })}
      </g>
      <g stroke="#FFFFFF" fill="none" strokeLinecap="round">
        <path d="M-40 380 L1480 120" strokeWidth="26" />
        <path d="M300 -40 L760 600" strokeWidth="18" />
        <path d="M980 -40 L1180 600" strokeWidth="14" />
        <path d="M-40 140 L1480 300" strokeWidth="9" />
        <path d="M560 -40 L420 600" strokeWidth="7" />
      </g>
      {/* Pin */}
      <g transform="translate(860 300)">
        <path d="M0 -44c-13 0-23 10-23 23 0 17 23 39 23 39s23-22 23-39c0-13-10-23-23-23z" fill="#000" />
        <circle cy="-21" r="7" fill="#fff" />
      </g>
    </svg>
  );
}

/** Map band with a white "How to find us" card. */
export default function FindUs() {
  return (
    <section aria-labelledby="find-us" className="relative overflow-hidden bg-[#DDDDDD] py-12 lg:py-[50px]">
      <MapArt />
      <div className="container-site relative">
        <div className="max-w-[424px] overflow-hidden rounded-2xl bg-paper text-ink">
          <h2 id="find-us" className="border-b border-line/10 px-6 py-9 text-lg font-bold uppercase tracking-[0.1em] sm:px-12">
            How to find us
          </h2>
          <div className="px-6 py-9 sm:px-12">
            <p className="text-lg font-semibold uppercase">{site.address.line1}</p>
            <p className="mt-1 text-sm">{site.address.line2}</p>
            <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="mt-1 block hover:underline">
              {site.phone}
            </a>
            <ul className="mt-4 space-y-0.5 text-xs text-muted">
              {hours.map((h) => (
                <li key={h.days}>
                  {h.days}: {h.time}
                </li>
              ))}
            </ul>
            <a href={site.address.mapsUrl} target="_blank" rel="noreferrer" className="mt-6 inline-block text-sm underline underline-offset-4 hover:no-underline">
              Enlarge map
            </a>
            <a
              href={site.address.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 flex h-20 items-center justify-between rounded-2xl bg-ink px-8 text-sm uppercase text-paper transition hover:bg-ink/85"
            >
              Get directions
              <ArrowUpRight size={20} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
