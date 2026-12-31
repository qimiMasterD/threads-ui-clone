import { useOptimisticToggle } from "@/hooks/useOptimisticToggle";
import postService from "@/services/postService";

function parseRepostResponse(response) {
    const data = response?.data;
    if (!data || typeof data !== "object") return null;

    const active =
        typeof data.is_reposted === "boolean" ? data.is_reposted : undefined;
    const count =
        typeof data.reposts_and_quotes_count === "number"
            ? data.reposts_and_quotes_count
            : undefined;

    if (active === undefined && count === undefined) return null;
    return { active, count };
}

export function usePostRepost({
    postId,
    initialReposted = false,
    initialCount = 0,
    isAuthenticated = false,
}) {
    const { active, count, toggle } = useOptimisticToggle({
        targetId: postId,
        initialActive: initialReposted,
        initialCount,
        isAuthenticated,
        onToggleRequest: postService.toggleRepost,
        parseResponse: parseRepostResponse,
        unauthenticatedMessage: "Please log in to repost.",
        errorFallbackMessage: "Failed to update repost",
    });

    return {
        reposted: active,
        repostCount: count,
        toggleRepost: toggle,
    };
}

export default usePostRepost;
