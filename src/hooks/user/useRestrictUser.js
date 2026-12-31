import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "@/components/ui/toast";
import userService from "@/services/userService";
import { extractErrorMessage } from "@/utils/error";

const RESTRICT_TOAST_TIMEOUT_MS = 2500;

export function useRestrictUser({
    userId,
    username,
    initialRestricted = false,
    isAuthenticated = false,
} = {}) {
    const [restricted, setRestricted] = useState(Boolean(initialRestricted));
    const isPendingRef = useRef(false);

    // Keep all mounted cards authored by the same user in sync
    useEffect(() => {
        if (!userId) return;

        const handleUserRestricted = (event) => {
            if (String(event.detail?.userId) === String(userId)) {
                setRestricted(true);
            }
        };

        window.addEventListener("user:restricted", handleUserRestricted);
        return () => {
            window.removeEventListener("user:restricted", handleUserRestricted);
        };
    }, [userId]);

    const restrictUser = useCallback(async () => {
        if (!isAuthenticated) {
            toast.info("Please log in to restrict users.");
            return;
        }

        if (restricted || isPendingRef.current || !userId) return;

        isPendingRef.current = true;
        try {
            await userService.restrictUser(userId);
            setRestricted(true);

            window.dispatchEvent(
                new CustomEvent("user:restricted", {
                    detail: { userId },
                })
            );

            toast.info(
                username ? `Restricted @${username}` : "User restricted",
                { timeout: RESTRICT_TOAST_TIMEOUT_MS }
            );
        } catch (err) {
            toast.error(extractErrorMessage(err, "Failed to restrict user"));
        } finally {
            isPendingRef.current = false;
        }
    }, [isAuthenticated, restricted, userId, username]);

    return {
        restricted,
        restrictUser,
    };
}

export default useRestrictUser;
