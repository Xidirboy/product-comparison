import { MAX_COMPARE, PRODUCTS } from "../data/products";
import type { UseCompare } from "../hooks/useCompare";
import { useToast } from "../hooks/useToast";
import { ProductCard } from "./ProductCard";
import { ToastStack } from "./Toast";

interface ProductListProps {
  compare: UseCompare;
}

export function ProductList({ compare }: ProductListProps) {
  const { selectedIds, isSelected, isFull, toggle } = compare;
  const { toasts, showToast } = useToast();

  const handleToggle = (id: string) => {
    if (isSelected(id)) {
      toggle(id);
    } else if (isFull) {
      showToast(`Нельзя добавить больше ${MAX_COMPARE} товаров для сравнения`);
    } else {
      toggle(id);
    }
  };

  return (
    <section>
      <div className="mb-4 flex items-baseline justify-between">
        <h1 className="text-lg font-semibold text-ink-900 dark:text-ink-100">
          Товары
        </h1>
        <span className="text-sm text-ink-500 dark:text-ink-400">
          Выбрано{" "}
          <span className="font-semibold text-brand-600 dark:text-brand-400">
            {selectedIds.length}
          </span>{" "}
          из {MAX_COMPARE}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {PRODUCTS.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            selected={isSelected(product.id)}
            onToggle={handleToggle}
          />
        ))}
      </div>

      <ToastStack toasts={toasts} />
    </section>
  );
}
