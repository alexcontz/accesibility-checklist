import { useCallback, useRef, useState } from 'react';

export interface UseLocalStorageResult<T> {
  value: T;
  setValue: (nextValue: T | ((prev: T) => T)) => void;
  error: string | null;
  clearError: () => void;
}

function readFromStorage<T>(
  key: string,
  initialValue: T,
  validate?: (value: unknown) => value is T,
): { value: T; error: string | null } {
  if (typeof window === 'undefined') {
    return { value: initialValue, error: null };
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) {
      return { value: initialValue, error: null };
    }

    const parsed: unknown = JSON.parse(raw);
    if (validate && !validate(parsed)) {
      console.warn(`Invalid data shape in localStorage for key "${key}".`);
      return {
        value: initialValue,
        error: 'Saved data in local storage had an unexpected format and could not be loaded.',
      };
    }

    return { value: parsed as T, error: null };
  } catch (err) {
    console.warn(`Failed to read "${key}" from localStorage:`, err);
    return {
      value: initialValue,
      error: 'Saved data in local storage was corrupted or unreadable and could not be loaded.',
    };
  }
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  validate?: (value: unknown) => value is T,
): UseLocalStorageResult<T> {
  const [state, setState] = useState<{ value: T; error: string | null }>(() =>
    readFromStorage(key, initialValue, validate),
  );
  const valueRef = useRef<T>(state.value);

  const setValue = useCallback(
    (nextValue: T | ((prev: T) => T)) => {
      const resolved =
        typeof nextValue === 'function'
          ? (nextValue as (prev: T) => T)(valueRef.current)
          : nextValue;

      valueRef.current = resolved;

      try {
        window.localStorage.setItem(key, JSON.stringify(resolved));
        setState({ value: resolved, error: null });
      } catch (err) {
        console.warn(`Failed to write "${key}" to localStorage:`, err);
        setState({
          value: resolved,
          error:
            'Could not save changes to local storage. Storage quota may be exceeded or blocked by browser settings.',
        });
      }
    },
    [key],
  );

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }));
  }, []);

  return { value: state.value, setValue, error: state.error, clearError };
}
