import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "@/components/ui/toast";
import postService from "@/services/postService";
import { extractErrorMessage, isCanceledError } from "@/utils/error";

const DELETE_TOAST_TIMEOUT_MS = 2500;

export function usePostDelete({
    postId,
    isAuthenticated = false,
    onDeleted,
} = {}) {
    const [isDeleting, setIsDeleting] = useState(false);
    const abortControllerRef = useRef(null);

    const cancelDelete = useCallback(() => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
            abortControllerRef.current = null;
        }
    }, []);

    useEffect(() => cancelDelete, [cancelDelete]);

    const deletePost = useCallback(async () => {
        if (!isAuthenticated) {
            toast.info("Please log in to delete posts.");
            return;
        }

        if (abortControllerRef.current || !postId) return;

        const controller = new AbortController();
        abortControllerRef.current = controller;
        setIsDeleting(true);

        try {
            await postService.deletePost(postId, {
                signal: controller.signal,
            });

            if (controller.signal.aborted) return;

            window.dispatchEvent(
                new CustomEvent("post:deleted", {
                    detail: { postId },
                })
            );

            toast.info("Post deleted", { timeout: DELETE_TOAST_TIMEOUT_MS });
            onDeleted?.();
        } catch (err) {
            if (isCanceledError(err, controller.signal)) return;
            toast.error(extractErrorMessage(err, "Failed to delete post"));
        } finally {
            if (abortControllerRef.current === controller) {
                abortControllerRef.current = null;
            }
            setIsDeleting(false);
        }
    }, [isAuthenticated, postId, onDeleted]);

    return {
        isDeleting,
        deletePost,
        cancelDelete,
    };
}

export default usePostDelete;
