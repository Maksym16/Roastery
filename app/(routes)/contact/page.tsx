import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import ContactForm from "./ContactForm";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const items = [
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, "")}` },
    { icon: MapPin, label: "Café & roastery", value: `${site.address.line1}, ${site.address.line2}`, href: site.address.mapsUrl },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={["Say", <><em>hello.</em></>]}
        intro="Questions about an order, wholesale, or which beans suit your grinder? We usually reply within a day."
      />
      <section className="pb-24 sm:pb-32">
        <div className="container-site grid-12 gap-y-12">
          <Reveal immediate delay={0.3} className="col-span-4 sm:col-span-8 lg:col-span-7">
            <ContactForm />
          </Reveal>
          <Reveal immediate delay={0.4} className="col-span-4 sm:col-span-8 lg:col-span-4 lg:col-start-9">
            <ul className="space-y-3">
              {items.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="group flex items-start gap-4 rounded-card bg-cream-deep/70 p-5 transition hover:bg-espresso hover:text-cream"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-espresso">
                      <Icon size={18} aria-hidden />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-wider text-muted group-hover:text-cream/70">{label}</span>
                      <span className="mt-1 block font-medium">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
