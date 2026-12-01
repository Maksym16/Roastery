import type { Metadata } from "next";
import getCategory from "@/actions/get-category";
import getRoastTypes from "@/actions/get-roast-types";
import getProducts from "@/actions/get-products";
import getSizes from "@/actions/get-sizes";
import PageHero from "@/components/sections/PageHero";
import ProductList from "@/components/ProductList";
import Filter from "./components/Filter";
import MobileFilters from "./components/MobileFilters";

export const revalidate = 0;

interface CategoryPageProps {
  params: { categoryId: string };
  searchParams: { roastTypeId: string; sizeId: string };
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = await getCategory(params.categoryId);
  return { title: category?.name ?? "Shop" };
}

const CategoryPage = async ({ params, searchParams }: CategoryPageProps) => {
  const [products, sizes, roastTypes, category] = await Promise.all([
    getProducts({ categoryId: params.categoryId, roastTypeId: searchParams.roastTypeId, sizeId: searchParams.sizeId }),
    getSizes(),
    getRoastTypes(),
    getCategory(params.categoryId),
  ]);

  return (
    <>
      <PageHero eyebrow="Collection" title={[<em key="c">{category.name}</em>]} />
      <section className="pb-24 sm:pb-32">
        <div className="container-site lg:grid lg:grid-cols-12 lg:gap-x-10">
          <MobileFilters sizes={sizes} roastTypes={roastTypes} />
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 rounded-panel bg-cream-deep/70 p-6">
              <Filter valueKey="sizeId" name="Size" data={sizes} />
              <Filter valueKey="roastTypeId" name="Roast level" data={roastTypes} />
            </div>
          </aside>
          <div className="mt-8 lg:col-span-9 lg:mt-0">
            <ProductList items={products} className="lg:grid-cols-2 xl:grid-cols-3" />
          </div>
        </div>
      </section>
    </>
  );
};

export default CategoryPage;
