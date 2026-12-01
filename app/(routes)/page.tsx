import getProducts from "@/actions/get-products";
import getCategories from "@/actions/get-categories";

import Hero from "@/components/sections/Hero";
import CategoryRow from "@/components/sections/CategoryRow";
import InstagramGrid from "@/components/sections/InstagramGrid";
import FindUs from "@/components/sections/FindUs";

export const revalidate = 0;

const HomePage = async () => {
  const [products, categories] = await Promise.all([getProducts({}), getCategories()]);

  // One sliding row per category, in CMS order; empty categories are skipped.
  const rows = categories
    .map((c) => ({ category: c, items: products.filter((p) => p.category?.id === c.id) }))
    .filter((r) => r.items.length > 0);

  return (
    <>
      <Hero categories={categories} />
      {rows.map(({ category, items }) => (
        <CategoryRow key={category.id} title={category.name} href={`/category/${category.id}`} products={items} />
      ))}
      <InstagramGrid />
      <FindUs />
    </>
  );
};

export default HomePage;
