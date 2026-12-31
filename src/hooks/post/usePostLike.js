import { useOptimisticToggle } from "@/hooks/useOptimisticToggle";
import postService from "@/services/postService";

function parseLikeResponse(response) {
    const data = response?.data;
    if (!data || typeof data !== "object") return null;

    const active =
        typeof data.is_liked === "boolean" ? data.is_liked : undefined;
    const count =
        typeof data.likes_count === "number" ? data.likes_count : undefined;

    if (active === undefined && count === undefined) return null;
    return { active, count };
}

export function usePostLike({
    postId,
    initialLiked = false,
    initialCount = 0,
    isAuthenticated = false,
}) {
    const { active, count, toggle } = useOptimisticToggle({
        targetId: postId,
        initialActive: initialLiked,
        initialCount,
        isAuthenticated,
        onToggleRequest: postService.toggleLike,
        parseResponse: parseLikeResponse,
        unauthenticatedMessage: "Please log in to like posts.",
        errorFallbackMessage: "Failed to update like",
    });

    return {
        liked: active,
        likeCount: count,
        toggleLike: toggle,
    };
}

export default usePostLike;
