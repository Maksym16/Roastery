import type { Metadata } from "next";
import getProduct from "@/actions/get-product";
import getProducts from "@/actions/get-products";
import Gallery from "@/components/gallery";
import Info from "@/components/info";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CategoryRow from "@/components/sections/CategoryRow";
import { Reveal } from "@/components/motion/Reveal";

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
  const notes = product.description?.split(/\n+|- /).map((s) => s.trim()).filter(Boolean) ?? [];

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Catalog", href: "/shop" },
          { label: product.category.name, href: `/category/${product.category.id}` },
          { label: product.name },
        ]}
      />
      <section className="frame pb-20">
        <div className="grid items-start gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-14">
          <Reveal immediate>
            <Gallery images={product.images} alt={`${product.name} coffee bag`} />
          </Reveal>
          <Reveal immediate delay={0.1} className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <Info data={product} />
            {notes.length > 0 && (
              <div className="mt-8 space-y-3 px-1 text-sm leading-6 text-muted sm:px-12">
                <h2 className="text-xs font-bold uppercase tracking-[0.1em] text-ink">Description</h2>
                {notes.map((n) => (
                  <p key={n}>{n}</p>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {suggested.length > 0 && (
        <CategoryRow title="You may also like" href={`/category/${product.category.id}`} allLabel={`All ${product.category.name}`} products={suggested} />
      )}
    </>
  );
};

export default ProductPage;
