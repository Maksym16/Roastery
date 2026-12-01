import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductList from "@/components/ProductList";
import { ButtonLink } from "@/components/ui/Button";
import { Product } from "@/types";

export default function BestSellers({ products }: { products: Product[] }) {
  return (
    <section className="section">
      <div className="container-site">
        <div className="mb-12 flex flex-col justify-between gap-8 sm:mb-16 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Best sellers"
            title={["Signature", <><em>roasts</em> we love</>]}
            intro="The coffees our regulars come back for, week after week."
          />
          <ButtonLink href="/shop" variant="outline" className="shrink-0 self-start md:self-auto">
            Shop all beans <ArrowRight size={16} aria-hidden />
          </ButtonLink>
        </div>
        <ProductList items={products} className="lg:grid-cols-4" />
      </div>
    </section>
  );
}
