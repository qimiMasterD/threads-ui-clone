import { useCallback, useEffect, useState } from "react";
import { mockPosts } from "@/data/mockPosts";
import postService from "@/services/postService";
import { extractErrorMessage } from "@/utils/error";

function findMatchingInitialPost(initialPost, postId) {
    if (initialPost && String(initialPost.id) === String(postId)) {
        return initialPost;
    }
    return null;
}

export function usePostDetail({ postId, initialPost = null, isInitializing }) {
    const matchedInitial = findMatchingInitialPost(initialPost, postId);

    const [state, setState] = useState({
        postId: matchedInitial ? String(postId) : null,
        post: matchedInitial,
        error: null,
        settled: Boolean(matchedInitial),
    });
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        if (!postId || isInitializing) return;

        let isCancelled = false;
        const seededPost = findMatchingInitialPost(initialPost, postId);

        postService
            .getPostById(postId)
            .then((fetchedPost) => {
                if (isCancelled) return;
                setState({
                    postId: String(postId),
                    post: fetchedPost,
                    error: null,
                    settled: true,
                });
            })
            .catch((err) => {
                if (isCancelled) return;

                // Keep seeded navigation state or mock post fallback if available
                const fallbackPost =
                    seededPost ||
                    mockPosts.find((item) => String(item.id) === String(postId));

                if (fallbackPost) {
                    setState({
                        postId: String(postId),
                        post: fallbackPost,
                        error: null,
                        settled: true,
                    });
                    return;
                }

                setState({
                    postId: String(postId),
                    post: null,
                    error: extractErrorMessage(err, "Failed to load thread"),
                    settled: true,
                });
            });

        return () => {
            isCancelled = true;
        };
    }, [postId, initialPost, isInitializing, reloadKey]);

    useEffect(() => {
        if (!postId) return;

        const handleReplyCreated = (event) => {
            const createdReply = event.detail;
            if (
                !createdReply?.id ||
                String(createdReply.parent_id) !== String(postId)
            ) {
                return;
            }

            setState((prev) => {
                if (!prev.post || String(prev.post.id) !== String(postId)) {
                    return prev;
                }
                const currentCount = Number(prev.post.replies_count ?? 0);
                return {
                    ...prev,
                    post: {
                        ...prev.post,
                        replies_count: currentCount + 1,
                    },
                };
            });
        };

        window.addEventListener("reply:created", handleReplyCreated);
        return () => {
            window.removeEventListener("reply:created", handleReplyCreated);
        };
    }, [postId]);

    const isCurrentPost = state.postId === String(postId);
    const post = isCurrentPost ? state.post : matchedInitial;
    const error = isCurrentPost ? state.error : null;
    const isLoading = !post && (!isCurrentPost || !state.settled);

    const retry = useCallback(() => {
        setState({
            postId: null,
            post: null,
            error: null,
            settled: false,
        });
        setReloadKey((prev) => prev + 1);
    }, []);

    return {
        post,
        isLoading,
        error,
        retry,
    };
}

export default usePostDetail;
