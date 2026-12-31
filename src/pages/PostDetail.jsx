import { Fragment, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import { useSelector } from "react-redux";
import {
    ArrowLeft,
    ArrowUpDown,
    ChevronDown,
    ChevronRight,
    CircleEllipsis,
} from "lucide-react";
import {
    PostDetailView,
    PostRepliesSection,
    PostReplyBar,
    PostSkeleton,
    ReplyPostModal,
} from "@/components/post";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { usePostDetail } from "@/hooks/post";
import {
    selectAuthInitializing,
    selectIsAuthenticated,
} from "@/store/slices/authSlice";
import { formatCount } from "@/utils/formatters";
import { normalizePost } from "@/utils/post";

function PostDetail() {
    const { postId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const isInitializing = useSelector(selectAuthInitializing);
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const [replyPostId, setReplyPostId] = useState(null);

    const { post, isLoading, error, retry } = usePostDetail({
        postId,
        initialPost: location.state?.post ?? null,
        isInitializing,
    });

    const isReplyOpen = Boolean(post && replyPostId === post.id);
    const postUsername = post ? normalizePost(post).username : "";

    const handleOpenReply = () => {
        if (!isAuthenticated) {
            toast.info("Please log in to reply.");
            return;
        }
        if (post?.id) {
            setReplyPostId(post.id);
        }
    };

    const viewsCount = post?.views_count ?? post?.stats?.views;
    const hasViews =
        viewsCount !== undefined &&
        viewsCount !== null &&
        !Number.isNaN(Number(viewsCount)) &&
        Number(viewsCount) > 0;

    const handleGoBack = () => {
        if (window.history.length > 1) {
            navigate(-1);
        } else {
            navigate("/");
        }
    };

    return (
        <div className="flex flex-col">
            {/* Sticky Thread Detail Header */}
            <header className="sticky top-14 md:top-0 z-10 bg-background/90 backdrop-blur-sm py-3 px-4 md:px-2 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                    <button
                        type="button"
                        onClick={handleGoBack}
                        aria-label="Back"
                        title="Back"
                        className="size-8 rounded-full flex items-center justify-center text-foreground hover:bg-muted transition-colors cursor-pointer shrink-0"
                    >
                        <ArrowLeft className="size-5" />
                    </button>

                    <div className="min-w-0">
                        <h1 className="text-base font-bold text-foreground leading-tight">
                            Thread
                        </h1>
                        {hasViews && (
                            <p className="text-xs text-muted-foreground leading-tight mt-0.5">
                                {formatCount(viewsCount)} views
                            </p>
                        )}
                    </div>
                </div>

                <button
                    type="button"
                    aria-label="Thread options"
                    title="More"
                    className="size-8 rounded-full flex items-center justify-center text-foreground hover:bg-muted transition-colors cursor-pointer shrink-0"
                >
                    <CircleEllipsis className="size-5" />
                </button>
            </header>

            {/* Detail Card */}
            <section className="min-h-[calc(100vh-3.5rem)] bg-card text-card-foreground border-b-0 md:border md:border-b-0 border-border md:rounded-t-3xl overflow-hidden">
                {isLoading ? (
                    <PostSkeleton />
                ) : error ? (
                    <div className="py-16 px-6 text-center flex flex-col items-center gap-3">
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
                ) : !post ? (
                    <div className="py-16 px-6 text-center text-sm text-muted-foreground">
                        Thread not found.
                    </div>
                ) : (
                    <Fragment key={post.id}>
                        <PostDetailView
                            post={post}
                            onOpenReply={handleOpenReply}
                        />

                        {/* Sort, Activity & Inline Reply Trigger */}
                        <div className="border-b border-border">
                            <div className="px-6 py-3.5 flex items-center justify-between gap-3">
                                <button
                                    type="button"
                                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:opacity-75 transition-opacity cursor-pointer"
                                >
                                    <ArrowUpDown className="size-4" />
                                    <span>Top</span>
                                    <ChevronDown className="size-4 text-muted-foreground" />
                                </button>

                                <button
                                    type="button"
                                    className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                                >
                                    <span>View activity</span>
                                    <ChevronRight className="size-4" />
                                </button>
                            </div>

                            <PostReplyBar
                                username={postUsername}
                                onOpenReply={handleOpenReply}
                            />
                        </div>

                        {/* Replies List with Infinite Scroll */}
                        <PostRepliesSection
                            postId={post.id}
                            postAuthorId={post.user_id ?? post.user?.id}
                        />

                        {isAuthenticated && (
                            <ReplyPostModal
                                open={isReplyOpen}
                                onOpenChange={(nextOpen) =>
                                    setReplyPostId(nextOpen ? post.id : null)
                                }
                                post={post}
                            />
                        )}
                    </Fragment>
                )}
            </section>
        </div>
    );
}

export default PostDetail;
