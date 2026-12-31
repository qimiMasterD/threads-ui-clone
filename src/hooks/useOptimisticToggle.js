import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "@/components/ui/toast";
import { extractErrorMessage } from "@/utils/error";

const DEFAULT_DEBOUNCE_MS = 300;

function getDisplayCount(serverActive, serverCount, desiredActive) {
    if (desiredActive === serverActive) return serverCount;
    return Math.max(0, serverCount + (desiredActive ? 1 : -1));
}

/**
 * Generic debounced, serialized optimistic toggle hook for toggle endpoints
 * (e.g. POST /posts/:id/like, POST /posts/:id/repost).
 *
 * - Every click updates UI state immediately (never dropped, even mid-flight).
 * - Rapid clicks within `debounceMs` collapse into 0 or 1 request.
 * - At most one toggle request runs at a time; mid-flight clicks sync after
 *   the active request settles.
 * - Reconciles against authoritative server values when `parseResponse` returns
 *   `{ active, count }`.
 * - Any failure (including `{ success: false }`) rolls back to the last
 *   server-confirmed state.
 */
export function useOptimisticToggle({
    targetId,
    initialActive = false,
    initialCount = 0,
    isAuthenticated = false,
    onToggleRequest,
    parseResponse,
    unauthenticatedMessage = "Please log in to continue.",
    errorFallbackMessage = "Action failed",
    debounceMs = DEFAULT_DEBOUNCE_MS,
}) {
    const normalizedInitialActive = Boolean(initialActive);
    const normalizedInitialCount = Number(initialCount) || 0;

    const [active, setActive] = useState(normalizedInitialActive);
    const [count, setCount] = useState(normalizedInitialCount);

    const serverActiveRef = useRef(normalizedInitialActive);
    const serverCountRef = useRef(normalizedInitialCount);
    const desiredActiveRef = useRef(normalizedInitialActive);
    const inFlightRef = useRef(false);
    const timerRef = useRef(null);
    const mountedRef = useRef(true);
    const requestFnRef = useRef(onToggleRequest);
    const parseResponseRef = useRef(parseResponse);

    useEffect(() => {
        requestFnRef.current = onToggleRequest;
    }, [onToggleRequest]);

    useEffect(() => {
        parseResponseRef.current = parseResponse;
    }, [parseResponse]);

    const syncWithServer = useCallback(async () => {
        if (inFlightRef.current || !targetId) return;

        while (desiredActiveRef.current !== serverActiveRef.current) {
            const prevServerActive = serverActiveRef.current;
            const targetActive = !prevServerActive;
            const nextServerCount = Math.max(
                0,
                serverCountRef.current + (targetActive ? 1 : -1)
            );

            inFlightRef.current = true;
            try {
                const response = await requestFnRef.current(targetId);
                const parsed = parseResponseRef.current?.(response);

                serverActiveRef.current =
                    typeof parsed?.active === "boolean"
                        ? parsed.active
                        : targetActive;
                serverCountRef.current =
                    typeof parsed?.count === "number"
                        ? parsed.count
                        : nextServerCount;

                // Guard against an infinite loop if the server state did not flip
                // (e.g. post was already toggled in another tab).
                if (serverActiveRef.current === prevServerActive) {
                    desiredActiveRef.current = serverActiveRef.current;
                    if (mountedRef.current) {
                        setActive(serverActiveRef.current);
                        setCount(serverCountRef.current);
                    }
                    break;
                }

                if (mountedRef.current) {
                    setCount(
                        getDisplayCount(
                            serverActiveRef.current,
                            serverCountRef.current,
                            desiredActiveRef.current
                        )
                    );
                }
            } catch (err) {
                if (timerRef.current !== null) {
                    clearTimeout(timerRef.current);
                    timerRef.current = null;
                }

                desiredActiveRef.current = serverActiveRef.current;

                if (mountedRef.current) {
                    setActive(serverActiveRef.current);
                    setCount(serverCountRef.current);

                    const message = extractErrorMessage(
                        err,
                        errorFallbackMessage
                    );
                    toast.error(message);
                }
                break;
            } finally {
                inFlightRef.current = false;
            }

            // If the user is still actively clicking, wait for the pending
            // debounce to settle before deciding if another toggle is needed.
            if (timerRef.current !== null) {
                break;
            }
        }
    }, [targetId, errorFallbackMessage]);

    useEffect(() => {
        mountedRef.current = true;

        return () => {
            mountedRef.current = false;
            if (timerRef.current !== null) {
                clearTimeout(timerRef.current);
                timerRef.current = null;

                // Flush a pending unsent toggle on unmount so navigating away
                // right after clicking does not drop the user's action.
                if (
                    targetId &&
                    !inFlightRef.current &&
                    desiredActiveRef.current !== serverActiveRef.current
                ) {
                    Promise.resolve(requestFnRef.current(targetId)).catch(
                        () => {}
                    );
                }
            }
        };
    }, [targetId]);

    const toggle = useCallback(() => {
        if (!isAuthenticated) {
            toast.info(unauthenticatedMessage);
            return;
        }

        if (!targetId) return;

        const nextActive = !desiredActiveRef.current;
        desiredActiveRef.current = nextActive;

        setActive(nextActive);
        setCount(
            getDisplayCount(
                serverActiveRef.current,
                serverCountRef.current,
                nextActive
            )
        );

        if (timerRef.current !== null) {
            clearTimeout(timerRef.current);
        }

        timerRef.current = setTimeout(() => {
            timerRef.current = null;
            syncWithServer();
        }, debounceMs);

        return nextActive;
    }, [
        isAuthenticated,
        unauthenticatedMessage,
        targetId,
        debounceMs,
        syncWithServer,
    ]);

    return {
        active,
        count,
        toggle,
    };
}

export default useOptimisticToggle;
