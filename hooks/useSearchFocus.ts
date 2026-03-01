import { useCallback, useEffect } from 'react';

interface UseSearchFocusOptions {
  enabled?: boolean;
}

export function useSearchFocus(options: UseSearchFocusOptions = {}) {
  const { enabled = true } = options;

  const focusSearch = useCallback(() => {
    if (typeof document === 'undefined') return;

    const input = document.getElementById('search-input') as
      | HTMLInputElement
      | null;

    if (input) {
      input.focus();
      input.classList.add('ring-2', 'ring-violet-400');
      setTimeout(() => {
        input.classList.remove('ring-2', 'ring-violet-400');
      }, 180);
    }
  }, []);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        focusSearch();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled, focusSearch]);

  return { focusSearch };
}

