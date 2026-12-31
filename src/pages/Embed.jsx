import { useEffect, useRef } from "react";
import { useParams } from "react-router";
import { useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faThreads } from "@fortawesome/free-brands-svg-icons";
import {
    faComment,
    faHeart,
    faPaperPlane,
} from "@fortawesome/free-regular-svg-icons";
import { RepostArrowsIcon } from "@/components/icons";
import UserAvatar from "@/components/UserAvatar";
import {
    PostAuthorMeta,
    PostMediaGallery,
    PostSkeleton,
    QuotedPostPreview,
} from "@/components/post";
import { Button } from "@/components/ui/button";
import { usePostDetail } from "@/hooks/post";
import { selectAuthInitializing } from "@/store/slices/authSlice";
import { formatCount, formatFullTimestamp } from "@/utils/formatters";
import { getPostUrl, normalizePost } from "@/utils/post";

function EmbedStatLink({ href, label, icon, count, isCustomIcon = false }) {
    const numericCount = Number(count);
    const hasCount =
        count !== undefined &&
        count !== null &&
        !Number.isNaN(numericCount) &&
        numericCount > 0;

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="inline-flex items-center gap-1.5 px-2 py-1.5 rounded-full text-foreground/80 hover:bg-muted transition-colors"
        >
            {isCustomIcon ? (
                icon
            ) : (
                <FontAwesomeIcon icon={icon} className="text-lg" />
            )}
            {hasCount && (
                <span className="text-xs font-normal tabular-nums">
                    {formatCount(numericCount)}
                </span>
            )}
        </a>
    );
}

function Embed() {
    const { postId } = useParams();
    const isInitializing = useSelector(selectAuthInitializing);
    const containerRef = useRef(null);

    const { post, isLoading, error, retry } = usePostDetail({
        postId,
        isInitializing,
    });

    // Notify same-origin parent iframe (e.g. EmbedModal preview) of content height
    // Skip while loading so PostSkeleton never causes the modal height to jump
    useEffect(() => {
        const el = containerRef.current;
        if (!el || isLoading || window.self === window.top) return;

        const notifyHeight = () => {
            const height = Math.ceil(el.getBoundingClientRect().height);
            if (height > 0) {
                window.parent.postMessage(
                    {
                        type: "threads-embed-resize",
                        postId: String(postId),
                        height,
                    },
                    window.location.origin
                );
            }
        };

        notifyHeight();

        if (typeof ResizeObserver === "undefined") return;
        const observer = new ResizeObserver(notifyHeight);
        observer.observe(el);

        return () => observer.disconnect();
    }, [postId, post, isLoading, error]);

    if (isLoading) {
        return (
            <div ref={containerRef} className="w-full bg-card">
                <PostSkeleton />
            </div>
        );
    }

    if (error) {
        return (
            <div
                ref={containerRef}
                className="w-full bg-card py-12 px-6 text-center flex flex-col items-center gap-3"
            >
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

    if (!post) {
        return (
            <div
                ref={containerRef}
                className="w-full bg-card py-12 px-6 text-center text-sm text-muted-foreground"
            >
                Thread not found.
            </div>
        );
    }

    const {
        username,
        avatarUrl,
        isVerified,
        topicName,
        mediaUrls,
        initialLikes,
        repliesCount,
        initialReposts,
        sharesCount,
    } = normalizePost(post);

    const originalPostUrl = getPostUrl(username, post.id);
    const fullTimestamp = formatFullTimestamp(
        post.created_at ?? post.createdAt
    );

    return (
        <article
            ref={containerRef}
            className="w-full bg-card text-card-foreground p-5 sm:p-6"
        >
            {/* Header: Avatar + Author Meta + Follow | View on Threads */}
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                    <a
                        href={originalPostUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0"
                    >
                        <UserAvatar src={avatarUrl} alt={username} />
                    </a>

                    <div className="flex items-center gap-1.5 min-w-0">
                        <a
                            href={originalPostUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-w-0 hover:underline"
                        >
                            <PostAuthorMeta
                                username={username}
                                isVerified={isVerified}
                                topicName={topicName}
                            />
                        </a>
                        <span
                            aria-hidden="true"
                            className="text-sm text-muted-foreground shrink-0"
                        >
                            ·
                        </span>
                        <a
                            href={originalPostUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-semibold text-foreground hover:underline shrink-0"
                        >
                            Follow
                        </a>
                    </div>
                </div>

                <a
                    href={originalPostUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 h-8.5 px-3 rounded-xl border border-border bg-card hover:bg-muted text-xs sm:text-sm font-semibold text-foreground transition-colors whitespace-nowrap shrink-0"
                >
                    <span>View on Threads</span>
                    <FontAwesomeIcon
                        icon={faThreads}
                        aria-hidden="true"
                        className="text-base"
                    />
                </a>
            </div>

            {/* Post Body */}
            {post.content && (
                <p className="mt-3 text-[15px] leading-relaxed text-foreground whitespace-pre-line wrap-break-word">
                    {post.content}
                </p>
            )}

            {/* Media */}
            <PostMediaGallery
                mediaUrls={mediaUrls}
                postId={`${post.id}-embed`}
                altPrefix={`Post by ${username}`}
                compact
            />

            {/* Quoted Original Post */}
            {post.original_post && (
                <QuotedPostPreview
                    post={post.original_post}
                    className="bg-muted/30"
                />
            )}

            {/* Full Posted Timestamp */}
            {fullTimestamp && (
                <a
                    href={originalPostUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-xs text-muted-foreground hover:underline"
                >
                    {fullTimestamp}
                </a>
            )}

            {/* Interaction Bar (all navigate to original post in new tab) */}
            <div className="mt-2 -ml-2 flex items-center gap-1">
                <EmbedStatLink
                    href={originalPostUrl}
                    label="Like on Threads"
                    icon={faHeart}
                    count={initialLikes}
                />
                <EmbedStatLink
                    href={originalPostUrl}
                    label="Reply on Threads"
                    icon={faComment}
                    count={repliesCount}
                />
                <EmbedStatLink
                    href={originalPostUrl}
                    label="Repost on Threads"
                    isCustomIcon
                    icon={<RepostArrowsIcon className="size-4.75" />}
                    count={initialReposts}
                />
                <EmbedStatLink
                    href={originalPostUrl}
                    label="Share on Threads"
                    icon={faPaperPlane}
                    count={sharesCount}
                />
            </div>
        </article>
    );
}

export default Embed;
