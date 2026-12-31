import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faThreads } from "@fortawesome/free-brands-svg-icons";
import {
    faBookmark,
    faComment,
    faHeart,
    faPaperPlane,
} from "@fortawesome/free-regular-svg-icons";
import { RepostArrowsIcon } from "@/components/icons";
import UserAvatar from "@/components/UserAvatar";
import { COPY_IMAGE_FORMATS } from "@/constants/post";
import { cn } from "@/lib/utils";
import { formatCount } from "@/utils/formatters";
import { normalizePost } from "@/utils/post";
import PostAuthorMeta from "../../PostAuthorMeta";
import PostMediaGallery from "../../PostMediaGallery";
import QuotedPostPreview from "../../QuotedPostPreview";

function MetricItem({ icon, count, showCount = true, isCustomIcon = false }) {
    const numericCount = Number(count);
    const shouldShowCount =
        showCount &&
        count !== undefined &&
        count !== null &&
        !Number.isNaN(numericCount) &&
        numericCount > 0;

    return (
        <span className="inline-flex items-center gap-1.5 text-xs">
            {isCustomIcon ? (
                icon
            ) : (
                <FontAwesomeIcon icon={icon} className="text-base" />
            )}
            {shouldShowCount && <span>{formatCount(numericCount)}</span>}
        </span>
    );
}

function PostImageCard({
    ref,
    post,
    theme = "light",
    showMetrics = true,
    format = "auto",
    likesCountOverride,
    repostsCountOverride,
}) {
    if (!post) return null;

    const {
        username,
        avatarUrl,
        isVerified,
        topicName,
        createdAt,
        mediaUrls,
        initialLikes,
        repliesCount,
        initialReposts,
        sharesCount,
    } = normalizePost(post);

    const likesCount = likesCountOverride ?? initialLikes;
    const repostsCount = repostsCountOverride ?? initialReposts;

    const activeFormat =
        COPY_IMAGE_FORMATS.find((item) => item.id === format) ||
        COPY_IMAGE_FORMATS[0];

    return (
        <div
            ref={ref}
            className={cn(
                theme === "dark" ? "dark" : "light",
                "w-full p-6 sm:p-7 flex items-center justify-center bg-muted text-foreground transition-colors",
                activeFormat.aspectClass
            )}
        >
            <div className="w-full rounded-2xl border border-border bg-card text-card-foreground p-5 flex flex-col gap-3 shadow-xs transition-colors">
                {/* Author Header */}
                <div className="flex items-center gap-3 min-w-0">
                    <UserAvatar src={avatarUrl} alt={username} />
                    <PostAuthorMeta
                        username={username}
                        isVerified={isVerified}
                        topicName={topicName}
                        createdAt={createdAt}
                    />
                </div>

                {/* Body */}
                {post.content && (
                    <p className="text-[15px] leading-relaxed text-foreground whitespace-pre-line wrap-break-word">
                        {post.content}
                    </p>
                )}

                {/* Media */}
                <PostMediaGallery
                    mediaUrls={mediaUrls}
                    postId={`${post.id}-export`}
                    altPrefix={`Post by ${username}`}
                    compact
                />

                {/* Quoted Original Post */}
                {post.original_post && (
                    <QuotedPostPreview
                        post={post.original_post}
                        className="bg-muted/40"
                    />
                )}

                {/* Bottom Row: Action Icons (numbers toggled by showMetrics) + Threads Watermark */}
                <div className="pt-1 flex items-end justify-between gap-4">
                    <div className="flex items-center gap-4 text-foreground/80">
                        <MetricItem
                            icon={faHeart}
                            count={likesCount}
                            showCount={showMetrics}
                        />
                        <MetricItem
                            icon={faComment}
                            count={repliesCount}
                            showCount={showMetrics}
                        />
                        <MetricItem
                            isCustomIcon
                            icon={<RepostArrowsIcon className="size-4.5" />}
                            count={repostsCount}
                            showCount={showMetrics}
                        />
                        <MetricItem
                            icon={faPaperPlane}
                            count={sharesCount}
                            showCount={showMetrics}
                        />
                        <MetricItem icon={faBookmark} showCount={false} />
                    </div>

                    <FontAwesomeIcon
                        icon={faThreads}
                        aria-hidden="true"
                        className="ml-auto text-2xl text-foreground shrink-0"
                    />
                </div>
            </div>
        </div>
    );
}

export default PostImageCard;
