import http from "@/utils/http";
import { getAccessToken } from "@/services/authService";

/**
 * Fetches paginated feed posts from GET /posts/feed.
 * Returns `{ posts: Array, pagination: Object | null }`.
 */
export async function getFeed({ page = 1, perPage = 10 } = {}) {
    const hasToken = Boolean(getAccessToken());

    const response = await http.get("/posts/feed", {
        params: {
            page,
            per_page: perPage,
        },
        // Prevent refresh-token attempt if called while unauthenticated
        ...(hasToken ? {} : { _retry: true }),
    });

    if (response?.success === false) {
        throw new Error(response?.message || "Failed to load feed");
    }

    return {
        posts: Array.isArray(response?.data) ? response.data : [],
        pagination: response?.pagination ?? null,
    };
}

/**
 * Fetches a single post by ID from GET /posts/:id.
 */
export async function getPostById(postId) {
    const hasToken = Boolean(getAccessToken());

    const response = await http.get(`/posts/${postId}`, {
        ...(hasToken ? {} : { _retry: true }),
    });

    if (response?.success === false) {
        throw new Error(response?.message || "Post not found");
    }

    return response?.data ?? response;
}

/**
 * Fetches paginated replies for a post from GET /posts/:id/replies.
 * Returns `{ replies: Array, pagination: Object | null }`.
 */
export async function getPostReplies(postId, { page = 1, perPage = 10 } = {}) {
    const hasToken = Boolean(getAccessToken());

    const response = await http.get(`/posts/${postId}/replies`, {
        params: {
            page,
            per_page: perPage,
        },
        ...(hasToken ? {} : { _retry: true }),
    });

    if (response?.success === false) {
        throw new Error(response?.message || "Failed to load replies");
    }

    return {
        replies: Array.isArray(response?.data) ? response.data : [],
        pagination: response?.pagination ?? null,
    };
}

/**
 * Toggles like status for a post via POST /posts/:id/like.
 * The Authorization Bearer header is attached automatically by http.js.
 */
export async function toggleLike(postId) {
    const response = await http.post(`/posts/${postId}/like`);

    if (response?.success === false) {
        throw new Error(response?.message || "Failed to update like");
    }

    return response;
}

/**
 * Toggles repost status for a post via POST /posts/:id/repost.
 * The Authorization Bearer header is attached automatically by http.js.
 */
export async function toggleRepost(postId) {
    const response = await http.post(`/posts/${postId}/repost`);

    if (response?.success === false) {
        throw new Error(response?.message || "Failed to update repost");
    }

    return response;
}

/**
 * Toggles saved status for a post via POST /posts/:id/save.
 * The Authorization Bearer header is attached automatically by http.js.
 */
export async function toggleSave(postId) {
    const response = await http.post(`/posts/${postId}/save`);

    if (response?.success === false) {
        throw new Error(response?.message || "Failed to update saved state");
    }

    return response;
}

/**
 * Hides a post from the user's feed via POST /posts/:id/hide.
 * The Authorization Bearer header is attached automatically by http.js.
 */
export async function hidePost(postId) {
    const response = await http.post(`/posts/${postId}/hide`);

    if (response?.success === false) {
        throw new Error(response?.message || "Failed to hide post");
    }

    return response;
}

/**
 * Deletes a post via POST /posts/:id with `{ _method: "DELETE" }`.
 * Supports an optional AbortSignal so the caller can cancel the in-flight request.
 */
export async function deletePost(postId, { signal } = {}) {
    const response = await http.post(
        `/posts/${postId}`,
        { _method: "DELETE" },
        { signal }
    );

    if (response?.success === false) {
        throw new Error(response?.message || "Failed to delete post");
    }

    return response;
}

/**
 * Reports a post via POST /posts/:id/report.
 * Supports an optional AbortSignal so the caller can cancel the in-flight request.
 */
export async function reportPost(
    postId,
    { reason, description = "" },
    { signal } = {}
) {
    const payload = { reason };
    if (description) {
        payload.description = description;
    }

    const response = await http.post(`/posts/${postId}/report`, payload, {
        signal,
    });

    if (response?.success === false) {
        const error = new Error(response?.message || "Failed to report post");
        error.errors = response?.errors;
        throw error;
    }

    return response;
}

/**
 * Uploads one or more media files via POST /upload/media (multipart/form-data).
 * The Authorization Bearer header is attached automatically by http.js.
 * Returns `{ paths: string[], urls: string[] }`.
 */
export async function uploadMedia(files) {
    const formData = new FormData();
    files.forEach((file) => {
        formData.append("media[]", file);
    });

    const response = await http.post("/upload/media", formData);

    if (response?.success === false) {
        const error = new Error(response?.message || "Failed to upload media");
        error.errors = response?.errors;
        throw error;
    }

    return {
        paths: Array.isArray(response?.data?.paths) ? response.data.paths : [],
        urls: Array.isArray(response?.data?.urls) ? response.data.urls : [],
    };
}

/**
 * Creates a new post via POST /posts (multipart/form-data).
 * The Authorization Bearer header is attached automatically by http.js.
 */
export async function createPost({ content = "", files = [] } = {}) {
    const formData = new FormData();

    if (content) {
        formData.append("content", content);
    }

    files.forEach((file) => {
        formData.append("media[]", file);
    });

    const response = await http.post("/posts", formData);

    if (response?.success === false) {
        const error = new Error(response?.message || "Failed to create post");
        error.errors = response?.errors;
        throw error;
    }

    return response;
}

/**
 * Creates a reply to a post via POST /posts/:id/reply (multipart/form-data).
 * The Authorization Bearer header is attached automatically by http.js.
 */
export async function createReply(
    postId,
    {
        content = "",
        files = [],
        replyPermission = "everyone",
        topicName = "",
    } = {}
) {
    const formData = new FormData();

    formData.append("content", content);
    formData.append("reply_permission", replyPermission);

    if (topicName) {
        formData.append("topic_name", topicName);
    }

    files.forEach((file) => {
        formData.append("media[]", file);
    });

    const response = await http.post(`/posts/${postId}/reply`, formData);

    if (response?.success === false) {
        const error = new Error(response?.message || "Failed to post reply");
        error.errors = response?.errors;
        throw error;
    }

    return response;
}

const postService = {
    getFeed,
    getPostById,
    getPostReplies,
    uploadMedia,
    createPost,
    createReply,
    toggleLike,
    toggleRepost,
    toggleSave,
    hidePost,
    deletePost,
    reportPost,
};

export default postService;
