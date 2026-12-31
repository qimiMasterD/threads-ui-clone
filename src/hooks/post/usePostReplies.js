import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "@/components/ui/toast";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import postService from "@/services/postService";
import { extractErrorMessage } from "@/utils/error";

const DEFAULT_PER_PAGE = 10;

export function usePostReplies({
    postId,
    isInitializing = false,
    perPage = DEFAULT_PER_PAGE,
}) {
    const [replies, setReplies] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isFetchingMore, setIsFetchingMore] = useState(false);
    const [error, setError] = useState(null);
    const [reloadKey, setReloadKey] = useState(0);

    const isFetchingMoreRef = useRef(false);
    const epochRef = useRef(0);

    useEffect(() => {
        if (!postId || isInitializing) return;

        let isCancelled = false;
        const currentEpoch = ++epochRef.current;

        postService
            .getPostReplies(postId, { page: 1, perPage })
            .then(({ replies: fetchedReplies, pagination: pageMeta }) => {
                if (isCancelled || currentEpoch !== epochRef.current) return;
                setReplies(fetchedReplies);
                setPagination(pageMeta);
                setError(null);
                setIsLoading(false);
            })
            .catch((err) => {
                if (isCancelled || currentEpoch !== epochRef.current) return;

                if (err?.response?.status === 401) {
                    setReplies([]);
                    setPagination(null);
                    setError(null);
                    setIsLoading(false);
                    return;
                }

                setError(extractErrorMessage(err, "Failed to load replies"));
                setIsLoading(false);
            });

        return () => {
            isCancelled = true;
            isFetchingMoreRef.current = false;
        };
    }, [postId, isInitializing, perPage, reloadKey]);

    useEffect(() => {
        const handleReplyCreated = (event) => {
            const createdReply = event.detail;
            if (
                !createdReply?.id ||
                String(createdReply.parent_id) !== String(postId)
            ) {
                return;
            }

            setReplies((prev) => [
                createdReply,
                ...prev.filter(
                    (item) => String(item.id) !== String(createdReply.id)
                ),
            ]);
        };

        const handlePostRemoved = (event) => {
            const removedPostId = event.detail?.postId;
            if (!removedPostId) return;

            setReplies((prev) =>
                prev.filter(
                    (item) => String(item.id) !== String(removedPostId)
                )
            );
        };

        const handleUserPostsRemoved = (event) => {
            const targetUserId = event.detail?.userId;
            if (!targetUserId) return;

            setReplies((prev) =>
                prev.filter((item) => {
                    const replyUserId = item.user_id ?? item.user?.id;
                    return String(replyUserId) !== String(targetUserId);
                })
            );
        };

        const handleUserRestricted = (event) => {
            const restrictedUserId = event.detail?.userId;
            if (!restrictedUserId) return;

            setReplies((prev) =>
                prev.map((item) => {
                    const replyUserId = item.user_id ?? item.user?.id;
                    if (String(replyUserId) !== String(restrictedUserId)) {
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

        window.addEventListener("reply:created", handleReplyCreated);
        window.addEventListener("post:hidden", handlePostRemoved);
        window.addEventListener("post:deleted", handlePostRemoved);
        window.addEventListener("user:muted", handleUserPostsRemoved);
        window.addEventListener("user:blocked", handleUserPostsRemoved);
        window.addEventListener("user:restricted", handleUserRestricted);

        return () => {
            window.removeEventListener("reply:created", handleReplyCreated);
            window.removeEventListener("post:hidden", handlePostRemoved);
            window.removeEventListener("post:deleted", handlePostRemoved);
            window.removeEventListener("user:muted", handleUserPostsRemoved);
            window.removeEventListener("user:blocked", handleUserPostsRemoved);
            window.removeEventListener(
                "user:restricted",
                handleUserRestricted
            );
        };
    }, [postId]);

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
            const { replies: fetchedReplies, pagination: pageMeta } =
                await postService.getPostReplies(postId, {
                    page: nextPage,
                    perPage,
                });

            if (requestEpoch !== epochRef.current) return;

            setReplies((prev) => {
                const existingIds = new Set(prev.map((item) => item.id));
                const uniqueNext = fetchedReplies.filter(
                    (item) => !existingIds.has(item.id)
                );
                return [...prev, ...uniqueNext];
            });
            setPagination(pageMeta);
        } catch (err) {
            if (requestEpoch !== epochRef.current) return;
            if (err?.response?.status === 401) return;

            toast.error(extractErrorMessage(err, "Failed to load replies"));
        } finally {
            if (requestEpoch === epochRef.current) {
                isFetchingMoreRef.current = false;
                setIsFetchingMore(false);
            }
        }
    }, [postId, hasNextPage, isLoading, pagination, perPage]);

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
        replies,
        isLoading,
        isFetchingMore,
        error,
        hasNextPage,
        loadMoreRef,
        retry,
    };
}

export default usePostReplies;
