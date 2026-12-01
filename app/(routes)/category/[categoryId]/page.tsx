import type { Metadata } from "next";
import getCategory from "@/actions/get-category";
import getCategories from "@/actions/get-categories";
import getRoastTypes from "@/actions/get-roast-types";
import getProducts from "@/actions/get-products";
import getSizes from "@/actions/get-sizes";
import Catalog from "@/components/catalog/Catalog";

export const revalidate = 0;

interface CategoryPageProps {
  params: { categoryId: string };
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = await getCategory(params.categoryId);
  return { title: category?.name ?? "Catalog" };
}

const CategoryPage = async ({ params }: CategoryPageProps) => {
  const [products, sizes, roastTypes, category, categories] = await Promise.all([
    getProducts({ categoryId: params.categoryId }),
    getSizes(),
    getRoastTypes(),
    getCategory(params.categoryId),
    getCategories(),
  ]);

  return (
    <Catalog
      title={category.name}
      crumbs={[{ label: "Catalog", href: "/shop" }, { label: category.name }]}
      products={products}
      categories={categories}
      roastTypes={roastTypes}
      sizes={sizes}
      categoryId={params.categoryId}
    />
  );
};

export default CategoryPage;
