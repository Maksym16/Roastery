import getProducts from "@/actions/get-products";
import getRoastTypes from "@/actions/get-roast-types";

import Hero from "@/components/sections/Hero";
import MarqueeBand from "@/components/sections/MarqueeBand";
import BestSellers from "@/components/sections/BestSellers";
import Story from "@/components/sections/Story";
import ShopGrid from "@/components/sections/ShopGrid";
import MenuTabs from "@/components/sections/MenuTabs";
import Testimonials from "@/components/sections/Testimonials";
import VisitUs from "@/components/sections/VisitUs";
import SectionHeading from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

export const revalidate = 0;

const HomePage = async () => {
  const [featured, all, roastTypes] = await Promise.all([
    getProducts({ isFeatured: true }),
    getProducts({}),
    getRoastTypes(),
  ]);

  return (
    <>
      <Hero featured={featured[0]} />
      <MarqueeBand />
      <BestSellers products={featured.slice(0, 4)} />
      <Story />

      <section className="section bg-cream-deep/60" id="shop">
        <div className="container-site">
          <SectionHeading
            eyebrow="Shop beans"
            title={["Find your", <><em>roast</em></>]}
            intro="Filter by roast level or origin. Every bag is roasted to order and shipped within days."
            className="mb-12"
          />
          <ShopGrid products={all} roastTypes={roastTypes} />
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="At the café" title={["On the", <><em>menu</em> today</>]} />
            <ButtonLink href="/menu" variant="outline" className="self-start md:self-auto">
              Full menu
            </ButtonLink>
          </div>
          <MenuTabs />
        </div>
      </section>

      <Testimonials />
      <VisitUs />
    </>
  );
};

export default HomePage;
