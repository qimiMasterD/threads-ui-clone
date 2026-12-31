import { useState } from "react";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
import ConfirmDialog from "@/components/ConfirmDialog";
import UserAvatar from "@/components/UserAvatar";
import { toast } from "@/components/ui/toast";
import {
    usePostDelete,
    usePostHide,
    usePostLike,
    usePostRepost,
    usePostSave,
} from "@/hooks/post";
import { useBlockUser, useMuteUser, useRestrictUser } from "@/hooks/user";
import {
    selectCurrentUser,
    selectIsAuthenticated,
} from "@/store/slices/authSlice";
import { getPostPath, getPostUrl, normalizePost } from "@/utils/post";
import PostAuthorMeta from "./PostAuthorMeta";
import PostMediaGallery from "./PostMediaGallery";
import QuotedPostPreview from "./QuotedPostPreview";
import { PostActions, PostOptionsMenu } from "./actions";
import {
    CopyAsImageModal,
    EmbedModal,
    QuotePostModal,
    ReportPostModal,
    SharePostModal,
} from "./modals";

function PostCard({ post, isAuthor = false }) {
    const navigate = useNavigate();
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const currentUser = useSelector(selectCurrentUser);

    const {
        user,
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
        initialLiked,
        initialReposted,
        initialSaved,
        initialRestricted,
    } = normalizePost(post);

    const { liked, likeCount, toggleLike } = usePostLike({
        postId: post.id,
        initialLiked,
        initialCount: initialLikes,
        isAuthenticated,
    });
    const { reposted, repostCount, toggleRepost } = usePostRepost({
        postId: post.id,
        initialReposted,
        initialCount: initialReposts,
        isAuthenticated,
    });
    const { saved, toggleSave } = usePostSave({
        postId: post.id,
        initialSaved,
        isAuthenticated,
    });
    const { hidePost } = usePostHide({
        postId: post.id,
        isAuthenticated,
    });
    const targetUserId = post.user_id ?? user.id;
    const { muteUser } = useMuteUser({
        userId: targetUserId,
        username,
        isAuthenticated,
    });
    const { restricted, restrictUser } = useRestrictUser({
        userId: targetUserId,
        username,
        initialRestricted,
        isAuthenticated,
    });
    const [isQuoteOpen, setIsQuoteOpen] = useState(false);
    const [isShareOpen, setIsShareOpen] = useState(false);
    const [isCopyImageOpen, setIsCopyImageOpen] = useState(false);
    const [isEmbedOpen, setIsEmbedOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [isBlockOpen, setIsBlockOpen] = useState(false);
    const [isReportOpen, setIsReportOpen] = useState(false);

    const { isDeleting, deletePost, cancelDelete } = usePostDelete({
        postId: post.id,
        isAuthenticated,
        onDeleted: () => setIsDeleteOpen(false),
    });
    const { isBlocking, blockUser, cancelBlock } = useBlockUser({
        userId: targetUserId,
        username,
        isAuthenticated,
        onBlocked: () => setIsBlockOpen(false),
    });

    const postUrl = getPostUrl(username, post.id);

    const isOwnPost = Boolean(
        isAuthenticated &&
            currentUser?.id &&
            user.id &&
            String(currentUser.id) === String(user.id)
    );

    const showFollowBadge =
        isAuthenticated &&
        user.id &&
        !isOwnPost &&
        user.is_followed_by_auth === false;

    const handleOptionsAction = (actionId) => {
        if (actionId === "save") {
            toggleSave();
        } else if (actionId === "not_interested") {
            hidePost();
        } else if (actionId === "mute") {
            muteUser();
        } else if (actionId === "restrict") {
            restrictUser();
        } else if (actionId === "block") {
            setIsBlockOpen(true);
        } else if (actionId === "report") {
            if (!isAuthenticated) {
                toast.info("Please log in to report posts.");
                return;
            }
            setIsReportOpen(true);
        } else if (actionId === "delete") {
            setIsDeleteOpen(true);
        }
    };

    const handleOpenQuote = () => {
        if (!isAuthenticated) {
            toast.info("Please log in to quote posts.");
            return;
        }
        setIsQuoteOpen(true);
    };

    const handleOpenReply = () => {
        navigate(getPostPath(username, post.id), {
            state: { post },
        });
    };

    const handleCardClick = (e) => {
        // Ignore clicks from React Portals (popovers/modals) mounted outside this card
        if (!e.currentTarget.contains(e.target)) return;
        if (
            e.target.closest(
                "button, a, video, input, textarea, [role='button']"
            )
        ) {
            return;
        }
        if (window.getSelection()?.toString()) return;

        navigate(getPostPath(username, post.id), {
            state: { post },
        });
    };

    return (
        <article
            onClick={handleCardClick}
            className="px-6 py-5 border-b border-border flex gap-3.5 cursor-pointer"
        >
            <UserAvatar
                src={avatarUrl}
                alt={username}
                showFollowBadge={showFollowBadge}
            />

            <div className="flex-1 min-w-0">
                {/* Author Row */}
                <div className="flex items-center justify-between gap-2">
                    <PostAuthorMeta
                        username={username}
                        isVerified={isVerified}
                        topicName={topicName}
                        createdAt={createdAt}
                        isAuthor={isAuthor}
                    />

                    <PostOptionsMenu
                        isOwnPost={isOwnPost}
                        saved={saved}
                        restricted={restricted}
                        postUrl={postUrl}
                        onSelectAction={handleOptionsAction}
                    />
                </div>

                {/* Body */}
                {post.content && (
                    <p className="mt-1 text-[15px] leading-relaxed text-foreground whitespace-pre-line wrap-break-word">
                        {post.content}
                    </p>
                )}

                {/* Media Gallery */}
                <PostMediaGallery
                    mediaUrls={mediaUrls}
                    postId={post.id}
                    altPrefix={`Post by ${username}`}
                />

                {/* Quoted Original Post (if present) */}
                {post.original_post && (
                    <QuotedPostPreview
                        post={post.original_post}
                        className="bg-muted/30"
                    />
                )}

                <PostActions
                    likesCount={likeCount}
                    repliesCount={repliesCount}
                    repostsCount={repostCount}
                    sharesCount={sharesCount}
                    liked={liked}
                    reposted={reposted}
                    saved={saved}
                    onToggleLike={toggleLike}
                    onReply={handleOpenReply}
                    onToggleRepost={toggleRepost}
                    onQuote={handleOpenQuote}
                    onShare={() => setIsShareOpen(true)}
                    onToggleSave={toggleSave}
                    showBookmark={isAuthenticated}
                />
            </div>

            {isAuthenticated && (
                <QuotePostModal
                    open={isQuoteOpen}
                    onOpenChange={setIsQuoteOpen}
                    post={post}
                />
            )}

            <SharePostModal
                open={isShareOpen}
                onOpenChange={setIsShareOpen}
                postUrl={postUrl}
                onCopyAsImage={() => {
                    setIsShareOpen(false);
                    setIsCopyImageOpen(true);
                }}
                onEmbedCode={() => {
                    setIsShareOpen(false);
                    setIsEmbedOpen(true);
                }}
            />

            <CopyAsImageModal
                open={isCopyImageOpen}
                onOpenChange={setIsCopyImageOpen}
                post={post}
                likesCount={likeCount}
                repostsCount={repostCount}
            />

            <EmbedModal
                open={isEmbedOpen}
                onOpenChange={setIsEmbedOpen}
                post={post}
            />

            {isOwnPost ? (
                <ConfirmDialog
                    open={isDeleteOpen}
                    onOpenChange={setIsDeleteOpen}
                    title="Delete post?"
                    description="If you delete this post, you won't be able to restore it."
                    confirmLabel="Delete"
                    cancelLabel="Cancel"
                    destructive
                    isLoading={isDeleting}
                    onConfirm={deletePost}
                    onCancel={cancelDelete}
                />
            ) : (
                <>
                    <ConfirmDialog
                        open={isBlockOpen}
                        onOpenChange={setIsBlockOpen}
                        title={`Block ${username}?`}
                        description={`${username} won't be able to find your profile or content. No one will see their replies to your posts and they won't be notified that you blocked them.`}
                        confirmLabel="Block"
                        cancelLabel="Cancel"
                        destructive
                        isLoading={isBlocking}
                        onConfirm={blockUser}
                        onCancel={cancelBlock}
                    />

                    <ReportPostModal
                        open={isReportOpen}
                        onOpenChange={setIsReportOpen}
                        postId={post.id}
                    />
                </>
            )}
        </article>
    );
}

export default PostCard;
