import { Link, Route, Routes, useNavigate } from "react-router-dom";
import { useCompare } from "./hooks/useCompare";
import { useTheme } from "./hooks/useTheme";
import { ComparisonIcon } from "./components/ComparisonIcon";
import { ThemeIcon } from "./components/ThemeIcon";
import { ProductsPage } from "./pages/ProductsPage";
import { ComparePage } from "./pages/ComparePage";

function App() {
  const compare = useCompare();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();

  const selectedCount = compare.selectedIds.length;

  return (
    <div className="min-h-screen bg-linear-to-b from-ink-50 to-ink-100 text-ink-900 dark:from-ink-950 dark:to-ink-900 dark:text-ink-100">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <header className="mb-8 flex items-start justify-between gap-4">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <ComparisonIcon className="h-9 w-9 shrink-0 text-brand-500" />
              <span className="text-2xl font-bold sm:text-3xl">Сравнение</span>
            </Link>
            <p className="mt-1 text-ink-500 dark:text-ink-400">
              Выберите товары и сравните их характеристики.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => navigate("/compare")}
              disabled={selectedCount === 0}
              aria-label="Сравнить выбранные товары"
              title="Сравнить"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 bg-white text-brand-500 shadow-sm transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 dark:border-ink-700 dark:bg-ink-800"
            >
              <ComparisonIcon className="h-5 w-5 text-brand-500" />
              {selectedCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-500 px-1 text-xs font-semibold text-white">
                  {selectedCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={toggle}
              aria-label="Переключить тему"
              title="Светлая / Тёмная тема"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-600 shadow-sm transition hover:scale-105 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-300"
            >
              <ThemeIcon theme={theme} />
            </button>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<ProductsPage compare={compare} />} />
          <Route path="/compare" element={<ComparePage compare={compare} />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
