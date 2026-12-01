import { Product } from "@/types";
import NoResults from "@/components/ui/NoResults";
import ProductCard from "@/components/ui/ProductCard";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

interface ProductListProps {
  items: Product[];
  className?: string;
}

export default function ProductList({ items, className }: ProductListProps) {
  if (items.length === 0) return <NoResults message="Check back soon — new roasts land every week." />;
  return (
    <Stagger
      as="ul"
      className={cn("grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-6", className)}
    >
      {items.map((item) => (
        <StaggerItem as="li" key={item.id}>
          <ProductCard product={item} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}
