import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import MenuTabs from "@/components/sections/MenuTabs";
import MarqueeBand from "@/components/sections/MarqueeBand";

export const metadata: Metadata = { title: "Café menu" };

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="Café menu"
        title={["Brewed to", <><em>order.</em></>]}
        intro="Espresso on our house blend, a rotating single origin on filter, and pastries baked every morning."
      />
      <section className="pb-24 sm:pb-32">
        <div className="container-site">
          <MenuTabs />
          <p className="mt-10 text-sm text-muted">
            Oat, almond and soy milk at no extra charge. Ask our team about allergens.
          </p>
        </div>
      </section>
      <MarqueeBand />
      <div className="h-24" />
    </>
  );
}
