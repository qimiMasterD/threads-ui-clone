import http from "@/utils/http";
import { getAccessToken } from "@/services/authService";

/**
 * Searches topics by keyword via GET /topics/search?q=...
 * Returns an array of topic objects `{ id, name, slug, description, posts_count }`.
 */
export async function searchTopics(query, { signal } = {}) {
    const trimmed = String(query ?? "").trim();
    if (!trimmed) return [];

    const hasToken = Boolean(getAccessToken());

    const response = await http.get("/topics/search", {
        params: { q: trimmed },
        signal,
        ...(hasToken ? {} : { _retry: true }),
    });

    if (response?.success === false) {
        throw new Error(response?.message || "Failed to search topics");
    }

    return Array.isArray(response?.data) ? response.data : [];
}

const topicService = {
    searchTopics,
};

export default topicService;
