import { formatRelativeTime } from "@/utils/formatters";

export function getPostPath(username, postId) {
    return `/@${encodeURIComponent(username || "unknown")}/post/${postId}`;
}

export function getPostUrl(username, postId) {
    return `${window.location.origin}${getPostPath(username, postId)}`;
}

export function getPostEmbedUrl(username, postId, theme = "auto") {
    const safeUsername = encodeURIComponent(
        String(username || "unknown").replace(/^@/, "")
    );
    const baseUrl = `${window.location.origin}/${safeUsername}/post/${postId}/embed`;

    if (theme === "light" || theme === "dark") {
        return `${baseUrl}?theme=${theme}`;
    }

    return baseUrl;
}

export function getPostEmbedCode(embedUrl) {
    return `<iframe src="${embedUrl}" width="100%" height="420" frameborder="0" scrolling="no" allowtransparency="true"></iframe>`;
}

/**
 * Normalizes a post object into a consistent UI-friendly shape.
 */
export function normalizePost(post) {
    const user = post?.user ?? {};

    const mediaUrls = Array.isArray(post?.media_urls)
        ? post.media_urls.filter(Boolean)
        : post?.image
          ? [post.image]
          : [];

    return {
        user,
        username: user.username || user.name || "unknown",
        avatarUrl: user.avatar_url ?? null,
        isVerified: Boolean(user.verified),
        topicName: post?.topic?.name?.trim() || null,
        createdAt: formatRelativeTime(post?.created_at ?? post?.createdAt),
        mediaUrls,
        initialLikes: Number(post?.likes_count ?? post?.stats?.likes ?? 0) || 0,
        repliesCount:
            Number(post?.replies_count ?? post?.stats?.comments ?? 0) || 0,
        initialReposts:
            Number(
                post?.reposts_and_quotes_count ??
                    post?.reposts_count ??
                    post?.stats?.reposts ??
                    0
            ) || 0,
        sharesCount: post?.stats?.shares,
        initialLiked: Boolean(post?.is_liked_by_auth ?? post?.is_liked),
        initialReposted: Boolean(
            post?.is_reposted_by_auth ?? post?.is_reposted
        ),
        initialSaved: Boolean(post?.is_saved_by_auth ?? post?.is_saved),
        initialRestricted: Boolean(user.is_restricted_by_auth),
    };
}
