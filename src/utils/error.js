/**
 * Extracts a human-readable error message from an Axios error, server payload,
 * or standard Error object, preferring field-level validation messages when present.
 */
export function extractErrorMessage(err, fallback = "Something went wrong") {
    if (typeof err === "string") return err;

    const serverErrors = err?.response?.data?.errors ?? err?.errors;
    if (serverErrors && typeof serverErrors === "object") {
        const firstValue = Object.values(serverErrors)[0];
        const firstMessage = Array.isArray(firstValue)
            ? firstValue[0]
            : firstValue;
        if (firstMessage) return String(firstMessage);
    }

    return err?.response?.data?.message || err?.message || fallback;
}

/**
 * Checks whether an error resulted from an aborted / canceled request.
 */
export function isCanceledError(err, signal) {
    return (
        Boolean(signal?.aborted) ||
        err?.code === "ERR_CANCELED" ||
        err?.name === "CanceledError" ||
        err?.name === "AbortError"
    );
}
