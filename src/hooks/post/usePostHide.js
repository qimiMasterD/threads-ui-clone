import { useCallback, useRef } from "react";
import { toast } from "@/components/ui/toast";
import postService from "@/services/postService";
import { extractErrorMessage } from "@/utils/error";

const HIDE_TOAST_TIMEOUT_MS = 2500;

export function usePostHide({ postId, isAuthenticated = false, onHidden } = {}) {
    const isPendingRef = useRef(false);

    const hidePost = useCallback(async () => {
        if (!isAuthenticated) {
            toast.info("Please log in to hide posts.");
            return;
        }

        if (isPendingRef.current || !postId) return;

        isPendingRef.current = true;
        try {
            await postService.hidePost(postId);

            window.dispatchEvent(
                new CustomEvent("post:hidden", {
                    detail: { postId },
                })
            );

            toast.info("Post hidden", { timeout: HIDE_TOAST_TIMEOUT_MS });
            onHidden?.();
        } catch (err) {
            toast.error(extractErrorMessage(err, "Failed to hide post"));
        } finally {
            isPendingRef.current = false;
        }
    }, [isAuthenticated, postId, onHidden]);

    return { hidePost };
}

export default usePostHide;
