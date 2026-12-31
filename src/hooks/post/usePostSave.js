import { useCallback } from "react";
import { toast } from "@/components/ui/toast";
import { useOptimisticToggle } from "@/hooks/useOptimisticToggle";
import postService from "@/services/postService";

const SAVE_TOAST_TIMEOUT_MS = 2000;

function parseSaveResponse(response) {
    const data = response?.data;
    if (!data || typeof data !== "object") return null;

    if (typeof data.is_saved !== "boolean") return null;
    return { active: data.is_saved };
}

export function usePostSave({
    postId,
    initialSaved = false,
    isAuthenticated = false,
}) {
    const { active, toggle } = useOptimisticToggle({
        targetId: postId,
        initialActive: initialSaved,
        isAuthenticated,
        onToggleRequest: postService.toggleSave,
        parseResponse: parseSaveResponse,
        unauthenticatedMessage: "Please log in to save posts.",
        errorFallbackMessage: "Failed to update saved state",
    });

    const toggleSave = useCallback(() => {
        const nextSaved = toggle();
        if (nextSaved === true) {
            toast.success("Saved", { timeout: SAVE_TOAST_TIMEOUT_MS });
        } else if (nextSaved === false) {
            toast.info("Removed from saved", {
                timeout: SAVE_TOAST_TIMEOUT_MS,
            });
        }
    }, [toggle]);

    return {
        saved: active,
        toggleSave,
    };
}

export default usePostSave;
