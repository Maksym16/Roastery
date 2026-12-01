import type { Metadata } from "next";
import Link from "next/link";
import getProducts from "@/actions/get-products";
import getRoastTypes from "@/actions/get-roast-types";
import getCategories from "@/actions/get-categories";
import PageHero from "@/components/sections/PageHero";
import ShopGrid from "@/components/sections/ShopGrid";
import { Reveal } from "@/components/motion/Reveal";

export const revalidate = 0;
export const metadata: Metadata = { title: "Shop coffee beans" };

export default async function ShopPage() {
  const [products, roastTypes, categories] = await Promise.all([getProducts({}), getRoastTypes(), getCategories()]);

  return (
    <>
      <PageHero
        eyebrow="Shop"
        title={["Fresh beans,", <><em>roasted</em> weekly.</>]}
        intro="Single origins, blends, espresso and decaf. Filter by roast and origin, or browse a collection."
      >
        <Reveal immediate delay={0.3} className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.id}`}
              className="rounded-full px-4 py-2 text-sm font-medium ring-1 ring-inset ring-line/15 transition hover:bg-espresso hover:text-cream active:scale-[0.97]"
            >
              {c.name}
            </Link>
          ))}
        </Reveal>
      </PageHero>
      <section className="pb-24 sm:pb-32">
        <div className="container-site">
          <ShopGrid products={products} roastTypes={roastTypes} />
        </div>
      </section>
    </>
  );
}
