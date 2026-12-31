import { useCallback, useEffect, useRef, useState } from "react";
import { useDebouncedCallback } from "@/hooks/useDebouncedCallback";
import topicService from "@/services/topicService";

const DEFAULT_DEBOUNCE_MS = 300;

/**
 * Debounced topic search against GET /topics/search?q=...
 * Cancels stale in-flight requests via AbortController.
 */
export function useTopicSearch({ delay = DEFAULT_DEBOUNCE_MS } = {}) {
    const [results, setResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);

    const abortRef = useRef(null);
    const requestIdRef = useRef(0);

    const abortInFlight = useCallback(() => {
        if (abortRef.current) {
            abortRef.current.abort();
            abortRef.current = null;
        }
    }, []);

    const runSearch = useCallback(
        async (rawQuery) => {
            const trimmed = String(rawQuery ?? "").trim();
            abortInFlight();

            if (!trimmed) {
                requestIdRef.current += 1;
                setResults([]);
                setIsSearching(false);
                return;
            }

            const controller = new AbortController();
            abortRef.current = controller;
            const currentId = ++requestIdRef.current;
            setIsSearching(true);

            try {
                const topics = await topicService.searchTopics(trimmed, {
                    signal: controller.signal,
                });

                if (currentId !== requestIdRef.current) return;
                setResults(topics);
            } catch (err) {
                if (
                    err?.name === "CanceledError" ||
                    err?.name === "AbortError" ||
                    err?.code === "ERR_CANCELED"
                ) {
                    return;
                }
                if (currentId !== requestIdRef.current) return;
                setResults([]);
            } finally {
                if (currentId === requestIdRef.current) {
                    abortRef.current = null;
                    setIsSearching(false);
                }
            }
        },
        [abortInFlight]
    );

    const debouncedSearch = useDebouncedCallback(runSearch, delay);

    const search = useCallback(
        (query) => {
            const trimmed = String(query ?? "").trim();
            if (!trimmed) {
                debouncedSearch.cancel();
                abortInFlight();
                requestIdRef.current += 1;
                setResults([]);
                setIsSearching(false);
                return;
            }

            setIsSearching(true);
            debouncedSearch(trimmed);
        },
        [debouncedSearch, abortInFlight]
    );

    const clear = useCallback(() => {
        debouncedSearch.cancel();
        abortInFlight();
        requestIdRef.current += 1;
        setResults([]);
        setIsSearching(false);
    }, [debouncedSearch, abortInFlight]);

    useEffect(() => {
        return () => {
            debouncedSearch.cancel();
            abortInFlight();
        };
    }, [debouncedSearch, abortInFlight]);

    return {
        results,
        isSearching,
        search,
        clear,
    };
}

export default useTopicSearch;
