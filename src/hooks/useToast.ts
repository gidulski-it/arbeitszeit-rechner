import { useState, useCallback, useRef } from 'react';
import { ToastMessage } from '../types';

/**
 * Custom hook for managing toast notifications.
 */
export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const idCounter = useRef<number>(0);

  const showToast = useCallback((message: string, type: ToastMessage['type'] = 'info'): void => {
    const id = ++idCounter.current;

    setToasts((prev) => [...prev, { id, message, type, exiting: false }]);

    // Start exit animation after 2.5s
    setTimeout(() => {
      setToasts((prev) =>
        prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
      );
    }, 2500);

    // Remove after exit animation completes
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const dismissToast = useCallback((id: number): void => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
    );
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 300);
  }, []);

  return { toasts, showToast, dismissToast };
}
