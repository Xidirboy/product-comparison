import { SPEC_ROWS } from "../data/products";
import type { Product } from "../types";
import { PhoneImage } from "./PhoneImage";
import { ComparisonIcon } from "./ComparisonIcon";
import { CloseIcon } from "./CloseIcon";

interface CompareTableProps {
  products: Product[];
  onRemove: (id: string) => void;
}

function valuesDiffer(values: string[]): boolean {
  if (values.length < 2) return false;
  return new Set(values).size > 1;
}

export function CompareTable({ products, onRemove }: CompareTableProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-ink-300 bg-white/50 p-12 text-center text-ink-500 dark:border-ink-700 dark:bg-ink-800/30 dark:text-ink-400">
        <ComparisonIcon className="mx-auto mb-3 h-12 w-12 text-ink-300 dark:text-ink-600" />
        Выберите товары выше, чтобы сравнить их.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-ink-200 bg-white shadow-sm dark:border-ink-700 dark:bg-ink-800">
      <table className="w-full border-collapse text-base">
        <thead>
          <tr className="border-b border-ink-200 dark:border-ink-700">
            <th
              scope="col"
              className="sticky left-0 z-10 bg-ink-50 p-4 text-center align-middle text-sm font-medium uppercase tracking-wide text-ink-500 dark:bg-ink-800 dark:text-ink-400"
            >
              Характеристика
            </th>
            {products.map((product) => (
              <th
                key={product.id}
                scope="col"
                className="min-w-37 p-4 text-center align-top"
              >
                <div className="flex flex-col items-center gap-2">
                  <div className="relative h-24 w-24">
                    <div className="h-full w-full overflow-hidden rounded-xl bg-ink-50 ring-1 ring-ink-100 dark:bg-ink-900/50 dark:ring-ink-700">
                      <PhoneImage
                        product={product}
                        className="object-contain"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      aria-label={`Убрать ${product.name}`}
                      title="Убрать"
                      className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-ink-400 shadow ring-1 ring-ink-200 transition hover:bg-danger-500 hover:text-white hover:ring-danger-500 dark:bg-ink-700 dark:ring-ink-600"
                    >
                      <CloseIcon />
                    </button>
                  </div>
                  <div>
                    <div className="font-semibold leading-tight text-ink-900 dark:text-ink-100">
                      {product.name}
                    </div>
                    <div className="mt-0.5 text-xs font-normal text-ink-500 dark:text-ink-400">
                      {product.brand}
                    </div>
                  </div>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SPEC_ROWS.map((row) => {
            const values = products.map((p) => row.format(p));
            const differ = valuesDiffer(values);
            return (
              <tr
                key={row.label}
                className={[
                  "border-b border-ink-100 last:border-0 dark:border-ink-700/60",
                  differ ? "bg-flag-50 dark:bg-flag-950/30" : "",
                ].join(" ")}
              >
                <th
                  scope="row"
                  className={[
                    "sticky left-0 z-10 p-4 text-left font-medium",
                    differ
                      ? "bg-flag-50 text-flag-700 dark:bg-flag-950/30 dark:text-flag-300"
                      : "bg-white text-ink-500 dark:bg-ink-800 dark:text-ink-400",
                  ].join(" ")}
                >
                  <span className="flex items-center gap-1.5">
                    {row.label}
                    {differ && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-flag-400"
                        title="Значения отличаются"
                      />
                    )}
                  </span>
                </th>
                {values.map((value, i) => (
                  <td
                    key={products[i].id}
                    className="p-4 text-center font-medium text-ink-900 dark:text-ink-100"
                  >
                    {value}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
