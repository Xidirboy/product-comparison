import { useCallback, useEffect, useRef, useState } from "react";

export interface ToastItem {
  id: number;
  message: string;
}

export function useToast(duration = 2500) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const idRef = useRef(0);
  const timeoutsRef = useRef<number[]>([]);

  const showToast = useCallback(
    (message: string) => {
      const id = idRef.current++;
      setToasts((prev) => [...prev, { id, message }]);

      const timer = window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
      timeoutsRef.current.push(timer);
    },
    [duration],
  );

  useEffect(() => {
    const timeouts = timeoutsRef.current;
    return () => timeouts.forEach(clearTimeout);
  }, []);

  return { toasts, showToast };
}
