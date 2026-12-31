import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "@/components/ui/toast";
import { mockPosts } from "@/data/mockPosts";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import postService from "@/services/postService";
import { extractErrorMessage } from "@/utils/error";

const DEFAULT_PER_PAGE = 10;

export function useFeed({
    isAuthenticated,
    isInitializing,
    perPage = DEFAULT_PER_PAGE,
}) {
    const [posts, setPosts] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isFetchingMore, setIsFetchingMore] = useState(false);
    const [error, setError] = useState(null);
    const [reloadKey, setReloadKey] = useState(0);

    const isFetchingMoreRef = useRef(false);
    const epochRef = useRef(0);

    useEffect(() => {
        if (isInitializing) return;

        let isCancelled = false;
        const currentEpoch = ++epochRef.current;

        postService
            .getFeed({ page: 1, perPage })
            .then(({ posts: fetchedPosts, pagination: pageMeta }) => {
                if (isCancelled || currentEpoch !== epochRef.current) return;
                setPosts(fetchedPosts);
                setPagination(pageMeta);
                setError(null);
                setIsLoading(false);
            })
            .catch((err) => {
                if (isCancelled || currentEpoch !== epochRef.current) return;

                // If unauthenticated and the feed endpoint requires auth (401), fall back to mockPosts
                if (err?.response?.status === 401 && !isAuthenticated) {
                    setPosts(mockPosts);
                    setPagination(null);
                    setError(null);
                    setIsLoading(false);
                    return;
                }

                const message = extractErrorMessage(
                    err,
                    "Failed to load feed"
                );

                setError(message);
                setIsLoading(false);
                toast.error(message);
            });

        return () => {
            isCancelled = true;
            isFetchingMoreRef.current = false;
        };
    }, [isInitializing, isAuthenticated, perPage, reloadKey]);

    useEffect(() => {
        const handlePostCreated = (event) => {
            const createdPost = event.detail;
            if (!createdPost?.id) return;

            setPosts((prev) => [
                createdPost,
                ...prev.filter((item) => item.id !== createdPost.id),
            ]);
        };

        const handlePostRemoved = (event) => {
            const removedPostId = event.detail?.postId;
            if (!removedPostId) return;

            setPosts((prev) =>
                prev.filter(
                    (item) => String(item.id) !== String(removedPostId)
                )
            );
        };

        const handleUserPostsRemoved = (event) => {
            const targetUserId = event.detail?.userId;
            if (!targetUserId) return;

            setPosts((prev) =>
                prev.filter((item) => {
                    const postUserId = item.user_id ?? item.user?.id;
                    return String(postUserId) !== String(targetUserId);
                })
            );
        };

        const handleUserRestricted = (event) => {
            const restrictedUserId = event.detail?.userId;
            if (!restrictedUserId) return;

            setPosts((prev) =>
                prev.map((item) => {
                    const postUserId = item.user_id ?? item.user?.id;
                    if (String(postUserId) !== String(restrictedUserId)) {
                        return item;
                    }
                    return {
                        ...item,
                        user: item.user
                            ? { ...item.user, is_restricted_by_auth: true }
                            : item.user,
                    };
                })
            );
        };

        window.addEventListener("post:created", handlePostCreated);
        window.addEventListener("post:hidden", handlePostRemoved);
        window.addEventListener("post:deleted", handlePostRemoved);
        window.addEventListener("user:muted", handleUserPostsRemoved);
        window.addEventListener("user:blocked", handleUserPostsRemoved);
        window.addEventListener("user:restricted", handleUserRestricted);
        return () => {
            window.removeEventListener("post:created", handlePostCreated);
            window.removeEventListener("post:hidden", handlePostRemoved);
            window.removeEventListener("post:deleted", handlePostRemoved);
            window.removeEventListener("user:muted", handleUserPostsRemoved);
            window.removeEventListener("user:blocked", handleUserPostsRemoved);
            window.removeEventListener(
                "user:restricted",
                handleUserRestricted
            );
        };
    }, []);

    const hasNextPage = Boolean(
        pagination && pagination.current_page < pagination.last_page
    );

    const loadMore = useCallback(async () => {
        if (!hasNextPage || isLoading || isFetchingMoreRef.current) return;

        const requestEpoch = epochRef.current;
        const nextPage = pagination.current_page + 1;

        isFetchingMoreRef.current = true;
        setIsFetchingMore(true);

        try {
            const { posts: fetchedPosts, pagination: pageMeta } =
                await postService.getFeed({
                    page: nextPage,
                    perPage,
                });

            if (requestEpoch !== epochRef.current) return;

            setPosts((prev) => {
                const existingIds = new Set(prev.map((item) => item.id));
                const uniqueNext = fetchedPosts.filter(
                    (item) => !existingIds.has(item.id)
                );
                return [...prev, ...uniqueNext];
            });
            setPagination(pageMeta);
        } catch (err) {
            if (requestEpoch !== epochRef.current) return;
            if (err?.response?.status === 401) return;

            const message =
                err?.response?.data?.message ||
                err?.message ||
                "Failed to load feed";
            toast.error(message);
        } finally {
            if (requestEpoch === epochRef.current) {
                isFetchingMoreRef.current = false;
                setIsFetchingMore(false);
            }
        }
    }, [hasNextPage, isLoading, pagination, perPage]);

    const retry = useCallback(() => {
        setIsLoading(true);
        setError(null);
        setReloadKey((prev) => prev + 1);
    }, []);

    const loadMoreRef = useInfiniteScroll({
        onLoadMore: loadMore,
        hasMore: hasNextPage,
        isLoading: isLoading || isFetchingMore,
    });

    return {
        posts,
        isLoading,
        isFetchingMore,
        error,
        hasNextPage,
        loadMoreRef,
        retry,
    };
}

export default useFeed;
