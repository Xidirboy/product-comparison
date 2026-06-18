import type { UseCompare } from "../hooks/useCompare";
import { ProductList } from "../components/ProductList";

interface ProductsPageProps {
  compare: UseCompare;
}

export function ProductsPage({ compare }: ProductsPageProps) {
  return <ProductList compare={compare} />;
}
