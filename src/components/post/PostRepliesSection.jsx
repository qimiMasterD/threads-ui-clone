import { useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { usePostReplies } from "@/hooks/post";
import { selectAuthInitializing } from "@/store/slices/authSlice";
import PostCard from "./PostCard";
import PostSkeleton from "./PostSkeleton";

function PostRepliesSection({ postId, postAuthorId }) {
    const isInitializing = useSelector(selectAuthInitializing);

    const {
        replies,
        isLoading,
        isFetchingMore,
        error,
        hasNextPage,
        loadMoreRef,
        retry,
    } = usePostReplies({ postId, isInitializing });

    if (isLoading) {
        return (
            <div>
                <PostSkeleton />
                <PostSkeleton />
            </div>
        );
    }

    if (error) {
        return (
            <div className="py-12 px-6 text-center flex flex-col items-center gap-3">
                <p className="text-sm text-muted-foreground">{error}</p>
                <Button
                    type="button"
                    variant="outline"
                    onClick={retry}
                    className="rounded-xl px-4"
                >
                    Try again
                </Button>
            </div>
        );
    }

    if (replies.length === 0) {
        return (
            <div className="py-12 px-6 text-center text-sm text-muted-foreground">
                No replies yet.
            </div>
        );
    }

    return (
        <div>
            {replies.map((reply) => {
                const replyAuthorId = reply.user_id ?? reply.user?.id;
                const isOpReply = Boolean(
                    postAuthorId &&
                        replyAuthorId &&
                        String(replyAuthorId) === String(postAuthorId)
                );

                return (
                    <PostCard
                        key={reply.id}
                        post={reply}
                        isAuthor={isOpReply}
                    />
                );
            })}

            {hasNextPage && (
                <div
                    ref={loadMoreRef}
                    className="py-6 flex items-center justify-center text-muted-foreground"
                >
                    {isFetchingMore && (
                        <FontAwesomeIcon
                            icon={faSpinner}
                            className="animate-spin text-base"
                        />
                    )}
                </div>
            )}
        </div>
    );
}

export default PostRepliesSection;
