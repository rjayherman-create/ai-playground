import { useEffect, useState, useCallback } from 'react';

export interface TvNavigableItem {
  id: string;
  onSelect: () => void;
}

export function useTvRemoteNavigation(
  items: TvNavigableItem[],
  options?: {
    columns?: number;
    enabled?: boolean;
    onBack?: () => void;
  }
) {
  const { columns = 3, enabled = true, onBack } = options || {};
  const [focusedIndex, setFocusedIndex] = useState<number>(0);

  // Keep index within bounds when items change
  useEffect(() => {
    if (focusedIndex >= items.length && items.length > 0) {
      setFocusedIndex(0);
    }
  }, [items.length, focusedIndex]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!enabled || items.length === 0) return;

      switch (e.key) {
        case 'ArrowRight':
          e.preventDefault();
          setFocusedIndex((prev) => (prev + 1) % items.length);
          break;

        case 'ArrowLeft':
          e.preventDefault();
          setFocusedIndex((prev) => (prev - 1 + items.length) % items.length);
          break;

        case 'ArrowDown':
          e.preventDefault();
          setFocusedIndex((prev) => {
            const next = prev + columns;
            return next < items.length ? next : prev;
          });
          break;

        case 'ArrowUp':
          e.preventDefault();
          setFocusedIndex((prev) => {
            const next = prev - columns;
            return next >= 0 ? next : prev;
          });
          break;

        case 'Enter':
        case ' ':
          e.preventDefault();
          if (items[focusedIndex]?.onSelect) {
            items[focusedIndex].onSelect();
          }
          break;

        case 'Escape':
        case 'Backspace':
          if (onBack) {
            e.preventDefault();
            onBack();
          }
          break;

        default:
          break;
      }
    },
    [enabled, items, columns, focusedIndex, onBack]
  );

  useEffect(() => {
    if (!enabled) return;
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled, handleKeyDown]);

  // Auto-scroll focused element into the center of the TV view
  useEffect(() => {
    if (!enabled || items.length === 0) return;
    const activeItem = items[focusedIndex];
    if (activeItem) {
      const element = document.getElementById(activeItem.id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
      }
    }
  }, [focusedIndex, enabled, items]);

  return {
    focusedIndex,
    setFocusedIndex,
    focusedItemId: items[focusedIndex]?.id || null,
  };
}
