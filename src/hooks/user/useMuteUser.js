import { useCallback, useRef } from "react";
import { toast } from "@/components/ui/toast";
import userService from "@/services/userService";
import { extractErrorMessage } from "@/utils/error";

const MUTE_TOAST_TIMEOUT_MS = 2500;

export function useMuteUser({
    userId,
    username,
    isAuthenticated = false,
    onMuted,
} = {}) {
    const isPendingRef = useRef(false);

    const muteUser = useCallback(async () => {
        if (!isAuthenticated) {
            toast.info("Please log in to mute users.");
            return;
        }

        if (isPendingRef.current || !userId) return;

        isPendingRef.current = true;
        try {
            await userService.muteUser(userId);

            window.dispatchEvent(
                new CustomEvent("user:muted", {
                    detail: { userId },
                })
            );

            toast.info(username ? `Muted @${username}` : "User muted", {
                timeout: MUTE_TOAST_TIMEOUT_MS,
            });
            onMuted?.();
        } catch (err) {
            toast.error(extractErrorMessage(err, "Failed to mute user"));
        } finally {
            isPendingRef.current = false;
        }
    }, [isAuthenticated, userId, username, onMuted]);

    return { muteUser };
}

export default useMuteUser;
