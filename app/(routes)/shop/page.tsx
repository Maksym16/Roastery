import type { Metadata } from "next";
import getProducts from "@/actions/get-products";
import getRoastTypes from "@/actions/get-roast-types";
import getCategories from "@/actions/get-categories";
import getSizes from "@/actions/get-sizes";
import Catalog from "@/components/catalog/Catalog";

export const revalidate = 0;
export const metadata: Metadata = { title: "Catalog" };

export default async function ShopPage({ searchParams }: { searchParams: { q?: string } }) {
  const [products, roastTypes, categories, sizes] = await Promise.all([
    getProducts({}),
    getRoastTypes(),
    getCategories(),
    getSizes(),
  ]);

  return (
    <Catalog
      key={searchParams.q ?? ""} // a new search starts with fresh filters
      title="All products"
      crumbs={[{ label: "Catalog" }]}
      products={products}
      categories={categories}
      roastTypes={roastTypes}
      sizes={sizes}
      query={searchParams.q}
    />
  );
}
