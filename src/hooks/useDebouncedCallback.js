import { useCallback, useEffect, useMemo, useRef } from "react";

/**
 * Returns a debounced version of `callback` that delays execution by `delay` ms
 * after the last invocation, with `.cancel()` support and automatic unmount cleanup.
 */
export function useDebouncedCallback(callback, delay = 600) {
    const callbackRef = useRef(callback);
    const timerRef = useRef(null);

    useEffect(() => {
        callbackRef.current = callback;
    }, [callback]);

    const cancel = useCallback(() => {
        if (timerRef.current !== null) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    }, []);

    useEffect(() => cancel, [cancel]);

    return useMemo(() => {
        const debounced = (...args) => {
            cancel();
            timerRef.current = setTimeout(() => {
                timerRef.current = null;
                callbackRef.current(...args);
            }, delay);
        };

        debounced.cancel = cancel;
        return debounced;
    }, [delay, cancel]);
}

export default useDebouncedCallback;
