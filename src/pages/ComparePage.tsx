import { Link } from "react-router-dom";
import type { UseCompare } from "../hooks/useCompare";
import { PRODUCTS } from "../data/products";
import { CompareTable } from "../components/CompareTable";
import { TrashIcon } from "../components/TrashIcon";
import { ArrowLeftIcon } from "../components/ArrowLeftIcon";

interface ComparePageProps {
  compare: UseCompare;
}

export function ComparePage({ compare }: ComparePageProps) {
  const selectedProducts = compare.selectedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is (typeof PRODUCTS)[number] => p !== undefined);

  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-ink-600 transition hover:bg-ink-200/60 dark:text-ink-300 dark:hover:bg-ink-800"
        >
          <ArrowLeftIcon />К товарам
        </Link>

        {compare.selectedIds.length > 0 && (
          <button
            type="button"
            onClick={compare.clear}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-ink-500 transition hover:bg-danger-50 hover:text-danger-600 dark:text-ink-400 dark:hover:bg-danger-950/40 dark:hover:text-danger-400"
          >
            <TrashIcon className="h-4 w-4" />
            Очистить всё
          </button>
        )}
      </div>

      <h1 className="mb-4 text-xl font-bold text-ink-900 dark:text-ink-100">
        Таблица сравнения
      </h1>

      <CompareTable products={selectedProducts} onRemove={compare.remove} />
    </section>
  );
}
