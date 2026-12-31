import UserAvatar from "@/components/UserAvatar";
import { cn } from "@/lib/utils";
import { normalizePost } from "@/utils/post";
import PostAuthorMeta from "./PostAuthorMeta";
import PostMediaGallery from "./PostMediaGallery";

function QuotedPostPreview({ post, className }) {
    if (!post) return null;

    const {
        username,
        avatarUrl,
        isVerified,
        topicName,
        createdAt,
        mediaUrls,
    } = normalizePost(post);

    return (
        <div
            className={cn(
                "mt-3 rounded-2xl border border-border p-3.5 bg-card",
                className
            )}
        >
            {/* Quoted Author Header */}
            <div className="flex items-center gap-2 min-w-0">
                <UserAvatar
                    src={avatarUrl}
                    alt={username}
                    className="size-5.5"
                />
                <PostAuthorMeta
                    username={username}
                    isVerified={isVerified}
                    topicName={topicName}
                    createdAt={createdAt}
                    compact
                />
            </div>

            {/* Quoted Text Content */}
            {post.content && (
                <p className="mt-1.5 text-[15px] leading-relaxed text-foreground whitespace-pre-line wrap-break-word">
                    {post.content}
                </p>
            )}

            <PostMediaGallery
                mediaUrls={mediaUrls}
                postId={`${post.id}-quoted`}
                altPrefix={`Quoted post by ${username}`}
                compact
            />
        </div>
    );
}

export default QuotedPostPreview;
