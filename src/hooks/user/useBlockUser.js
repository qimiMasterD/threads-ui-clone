import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "@/components/ui/toast";
import userService from "@/services/userService";
import { extractErrorMessage, isCanceledError } from "@/utils/error";

const BLOCK_TOAST_TIMEOUT_MS = 2500;

export function useBlockUser({
    userId,
    username,
    isAuthenticated = false,
    onBlocked,
} = {}) {
    const [isBlocking, setIsBlocking] = useState(false);
    const abortControllerRef = useRef(null);

    const cancelBlock = useCallback(() => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
            abortControllerRef.current = null;
        }
    }, []);

    useEffect(() => cancelBlock, [cancelBlock]);

    const blockUser = useCallback(async () => {
        if (!isAuthenticated) {
            toast.info("Please log in to block users.");
            return;
        }

        if (abortControllerRef.current || !userId) return;

        const controller = new AbortController();
        abortControllerRef.current = controller;
        setIsBlocking(true);

        try {
            await userService.blockUser(userId, {
                signal: controller.signal,
            });

            if (controller.signal.aborted) return;

            window.dispatchEvent(
                new CustomEvent("user:blocked", {
                    detail: { userId },
                })
            );

            toast.info(username ? `Blocked @${username}` : "User blocked", {
                timeout: BLOCK_TOAST_TIMEOUT_MS,
            });
            onBlocked?.();
        } catch (err) {
            if (isCanceledError(err, controller.signal)) return;
            toast.error(extractErrorMessage(err, "Failed to block user"));
        } finally {
            if (abortControllerRef.current === controller) {
                abortControllerRef.current = null;
            }
            setIsBlocking(false);
        }
    }, [isAuthenticated, userId, username, onBlocked]);

    return {
        isBlocking,
        blockUser,
        cancelBlock,
    };
}

export default useBlockUser;
