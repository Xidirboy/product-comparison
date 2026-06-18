import type { Product } from "../types";
import { PhoneImage } from "./PhoneImage";
import { ComparisonIcon } from "./ComparisonIcon";

interface ProductCardProps {
  product: Product;
  selected: boolean;
  onToggle: (id: string) => void;
}

export function ProductCard({ product, selected, onToggle }: ProductCardProps) {
  return (
    <button
      type="button"
      onClick={() => onToggle(product.id)}
      aria-pressed={selected}
      className={[
        "group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-white text-left transition",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
        "dark:bg-ink-800",
        selected
          ? "border-brand-500 ring-2 ring-brand-500/40 dark:border-brand-400"
          : "border-ink-200 hover:-tranink-y-0.5 hover:shadow-lg hover:shadow-ink-200/60 dark:border-ink-700 dark:hover:shadow-black/30",
      ].join(" ")}
    >
      <div className="relative aspect-square w-full h-65 bg-ink-50 dark:bg-ink-900/50">
        <PhoneImage product={product} className="object-cover" />

        <span
          className={[
            "absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full shadow-sm transition",
            selected
              ? "bg-brand-500 text-white"
              : "bg-white/80 text-ink-300 ring-1 ring-ink-200 group-hover:text-brand-400 dark:bg-ink-700/80 dark:text-ink-500 dark:ring-ink-600",
          ].join(" ")}
        >
          <ComparisonIcon className="h-4 w-4" />
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-0.5 border-t border-ink-100 p-3 dark:border-ink-700">
        <h3 className="font-semibold text-ink-900 dark:text-ink-100">
          {product.name}
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-sm text-ink-500 dark:text-ink-400">
            {product.brand}
          </span>
          <span className="font-semibold text-ink-900 dark:text-ink-100">
            ${product.price}
          </span>
        </div>
      </div>
    </button>
  );
}
