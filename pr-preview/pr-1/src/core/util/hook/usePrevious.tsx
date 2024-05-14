import { useRef, useEffect } from "react";

/**
 * Hook that returns previous value of the given value
 * @param {T} value - The value to get previous value of
 * @returns {T} previous value
 */
function usePreviousValue<T = any>(value: T) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}

export default usePreviousValue;
