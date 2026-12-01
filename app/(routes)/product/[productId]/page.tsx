import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import getProduct from "@/actions/get-product";
import getProducts from "@/actions/get-products";
import ProductList from "@/components/ProductList";
import Gallery from "@/components/gallery";
import Info from "@/components/info";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { scaleIn } from "@/lib/motion";

interface ProductPageProps {
  params: { productId: string };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProduct(params.productId);
  return { title: product?.name ?? "Coffee", description: product?.description };
}

const ProductPage = async ({ params }: ProductPageProps) => {
  const product = await getProduct(params.productId);
  if (!product) return null;

  const suggested = (await getProducts({ categoryId: product.category.id })).filter((p) => p.id !== product.id);

  return (
    <>
      <section className="pb-20 pt-8 sm:pt-12">
        <div className="container-site">
          <Link href="/shop" className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition hover:text-espresso">
            <ArrowLeft size={16} aria-hidden /> Back to shop
          </Link>
          <div className="grid-12 items-start gap-y-10">
            <Reveal immediate variants={scaleIn} className="col-span-4 sm:col-span-8 lg:col-span-6">
              <Gallery images={product.images} alt={`${product.name} coffee bag`} />
            </Reveal>
            <Reveal immediate delay={0.15} className="col-span-4 sm:col-span-8 lg:col-span-5 lg:col-start-8 lg:sticky lg:top-28">
              <Info data={product} />
            </Reveal>
          </div>
        </div>
      </section>

      {suggested.length > 0 && (
        <section className="section border-t border-line/10">
          <div className="container-site">
            <SectionHeading eyebrow="You might also like" title={[<>More from <em>{product.category.name}</em></>]} className="mb-12" />
            <ProductList items={suggested} />
          </div>
        </section>
      )}
    </>
  );
};

export default ProductPage;
