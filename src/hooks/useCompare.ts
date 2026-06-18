import { useCallback, useEffect, useState } from "react";
import { MAX_COMPARE, PRODUCTS } from "../data/products";

const STORAGE_KEY = "compare:selected-ids";

function loadSelectedIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(PRODUCTS.map((p) => p.id));
    return parsed
      .filter((id): id is string => typeof id === "string" && validIds.has(id))
      .slice(0, MAX_COMPARE);
  } catch {
    return [];
  }
}

export interface UseCompare {
  selectedIds: string[];
  isSelected: (id: string) => boolean;
  isFull: boolean;
  toggle: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
}

export function useCompare(): UseCompare {
  const [selectedIds, setSelectedIds] = useState<string[]>(loadSelectedIds);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedIds));
  }, [selectedIds]);

  const isSelected = useCallback(
    (id: string) => selectedIds.includes(id),
    [selectedIds],
  );

  const isFull = selectedIds.length >= MAX_COMPARE;

  const toggle = useCallback((id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, id];
    });
  }, []);

  const remove = useCallback((id: string) => {
    setSelectedIds((prev) => prev.filter((x) => x !== id));
  }, []);

  const clear = useCallback(() => setSelectedIds([]), []);

  return { selectedIds, isSelected, isFull, toggle, remove, clear };
}
