import { useCallback, useRef } from "react";
import { useSelector } from "react-redux";
import { ChevronRight } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import UserAvatar from "@/components/UserAvatar";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
    ACCEPTED_MEDIA_TYPES,
    CHAR_COUNTER_THRESHOLD,
    MAX_MEDIA_FILES,
    REPLY_COMPOSER_TOOLS,
} from "@/constants/post";
import { useReplyPost } from "@/hooks/post";
import { cn } from "@/lib/utils";
import { selectCurrentUser } from "@/store/slices/authSlice";
import { normalizePost } from "@/utils/post";
import PostAuthorMeta from "../../PostAuthorMeta";
import PostMediaGallery from "../../PostMediaGallery";
import MediaPreviewList from "./MediaPreviewList";
import ReplyPermissionMenu from "./ReplyPermissionMenu";
import ThreadComposerToolbar from "./ThreadComposerToolbar";
import ThreadModalHeader from "./ThreadModalHeader";
import TopicPickerInput from "./TopicPickerInput";

function ReplyPostModal({ open, onOpenChange, post }) {
    const currentUser = useSelector(selectCurrentUser);
    const textareaRef = useRef(null);
    const fileInputRef = useRef(null);
    const activePopoversRef = useRef(new Set());
    const lastPopoverCloseRef = useRef(0);

    const closeModal = useCallback(() => {
        activePopoversRef.current.clear();
        if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
        }
        onOpenChange?.(false);
    }, [onOpenChange]);

    const {
        content,
        setContent,
        topic,
        setTopic,
        replyPermission,
        setReplyPermission,
        mediaItems,
        addMediaFiles,
        removeMedia,
        canAddMoreMedia,
        isSubmitting,
        remainingChars,
        isOverLimit,
        canSubmit,
        reset,
        handleSubmit,
    } = useReplyPost({ postId: post?.id, onSuccess: closeModal });

    if (!post) return null;

    const {
        username: targetUsername,
        avatarUrl: targetAvatarUrl,
        isVerified: targetIsVerified,
        topicName: targetTopicName,
        createdAt: targetCreatedAt,
        mediaUrls: targetMediaUrls,
    } = normalizePost(post);

    const currentUsername =
        currentUser?.username || currentUser?.name || "you";

    const handleSubPopoverChange = (name, isOpen) => {
        if (isOpen) {
            activePopoversRef.current.add(name);
        } else {
            activePopoversRef.current.delete(name);
            lastPopoverCloseRef.current = performance.now();
        }
    };

    const handleOpenChange = (nextOpen, eventDetails) => {
        if (isSubmitting && !nextOpen) {
            eventDetails?.cancel?.();
            return;
        }

        // Layered dismissal: when a child popover (Post options / Topic picker)
        // is open or just dismissed by Esc / outside click, only close that
        // popover and keep ReplyPostModal open.
        if (
            !nextOpen &&
            (eventDetails?.reason === "outside-press" ||
                eventDetails?.reason === "escape-key") &&
            (activePopoversRef.current.size > 0 ||
                performance.now() - lastPopoverCloseRef.current < 100)
        ) {
            eventDetails?.cancel?.();
            return;
        }

        if (!nextOpen) {
            activePopoversRef.current.clear();
            reset();
            if (textareaRef.current) {
                textareaRef.current.style.height = "auto";
            }
        }
        onOpenChange?.(nextOpen);
    };

    const handleContentChange = (e) => {
        setContent(e.target.value);
        const el = e.target;
        el.style.height = "auto";
        el.style.height = `${el.scrollHeight}px`;
    };

    const handleFileInputChange = (e) => {
        addMediaFiles(e.target.files);
        e.target.value = "";
    };

    const handleToolClick = (toolId) => {
        if (toolId === "image") {
            fileInputRef.current?.click();
        }
    };

    const showCharCounter = remainingChars <= CHAR_COUNTER_THRESHOLD;

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent>
                <ThreadModalHeader
                    title="Reply"
                    showDrafts={false}
                    disabled={isSubmitting}
                    onCancel={() => handleOpenChange(false)}
                />

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col flex-1 min-h-0"
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept={ACCEPTED_MEDIA_TYPES}
                        onChange={handleFileInputChange}
                        className="hidden"
                    />

                    <div className="flex-1 overflow-y-auto px-6 py-4">
                        {/* Original Post Being Replied To */}
                        <div className="flex gap-3">
                            <div className="flex flex-col items-center shrink-0">
                                <UserAvatar
                                    src={targetAvatarUrl}
                                    alt={targetUsername}
                                />
                                <div
                                    aria-hidden="true"
                                    className="w-0.5 flex-1 min-h-6 bg-border rounded-full my-2"
                                />
                            </div>

                            <div className="flex-1 min-w-0 pb-4">
                                <PostAuthorMeta
                                    username={targetUsername}
                                    isVerified={targetIsVerified}
                                    topicName={targetTopicName}
                                    createdAt={targetCreatedAt}
                                />

                                {post.content && (
                                    <p className="mt-1 text-[15px] leading-relaxed text-foreground whitespace-pre-line wrap-break-word">
                                        {post.content}
                                    </p>
                                )}

                                <PostMediaGallery
                                    mediaUrls={targetMediaUrls}
                                    postId={`${post.id}-reply-target`}
                                    altPrefix={`Post by ${targetUsername}`}
                                    compact
                                />
                            </div>
                        </div>

                        {/* Reply Composer */}
                        <div className="flex gap-3">
                            <div className="flex flex-col items-center shrink-0">
                                <UserAvatar
                                    src={currentUser?.avatar_url}
                                    alt={currentUsername}
                                />
                                <div
                                    aria-hidden="true"
                                    className="w-0.5 flex-1 min-h-6 bg-border rounded-full mt-2"
                                />
                            </div>

                            <div className="flex-1 min-w-0 pb-2">
                                <div className="flex items-center gap-1 min-w-0">
                                    <span className="font-semibold text-[15px] text-foreground shrink-0">
                                        {currentUsername}
                                    </span>
                                    <ChevronRight className="size-3.5 text-muted-foreground/70 shrink-0" />
                                    <TopicPickerInput
                                        value={topic}
                                        onChange={setTopic}
                                        disabled={isSubmitting}
                                        onPopoverOpenChange={(isOpen) =>
                                            handleSubPopoverChange(
                                                "topic",
                                                isOpen
                                            )
                                        }
                                    />
                                </div>

                                <textarea
                                    ref={textareaRef}
                                    rows={1}
                                    value={content}
                                    disabled={isSubmitting}
                                    onChange={handleContentChange}
                                    placeholder={`Reply to ${targetUsername}...`}
                                    aria-label={`Reply to ${targetUsername}`}
                                    autoFocus
                                    className="mt-1 w-full bg-transparent text-[15px] leading-relaxed text-foreground placeholder:text-muted-foreground/70 resize-none outline-none overflow-hidden disabled:opacity-50"
                                />

                                <MediaPreviewList
                                    items={mediaItems}
                                    onRemove={removeMedia}
                                    disabled={isSubmitting}
                                />

                                <ThreadComposerToolbar
                                    tools={REPLY_COMPOSER_TOOLS}
                                    disabled={isSubmitting}
                                    disabledToolIds={{
                                        image: !canAddMoreMedia,
                                    }}
                                    toolTitles={
                                        !canAddMoreMedia
                                            ? {
                                                  image: `Maximum ${MAX_MEDIA_FILES} media files`,
                                              }
                                            : undefined
                                    }
                                    onToolClick={handleToolClick}
                                />
                            </div>
                        </div>

                        {/* Add to Thread Row */}
                        <div className="mt-2 flex items-center gap-3">
                            <div className="w-9 flex justify-center shrink-0">
                                <UserAvatar
                                    src={currentUser?.avatar_url}
                                    alt={currentUsername}
                                    className="size-4.5 opacity-60"
                                />
                            </div>
                            <button
                                type="button"
                                disabled={!canSubmit}
                                className="text-sm text-muted-foreground/70 hover:text-muted-foreground transition-colors cursor-pointer disabled:cursor-default disabled:opacity-60"
                            >
                                Add to thread
                            </button>
                        </div>
                    </div>

                    {/* Footer: Post options (Left) | Char counter + Post Button (Right) */}
                    <div className="px-6 py-4 border-t border-border/60 flex items-center justify-between gap-3 shrink-0">
                        <ReplyPermissionMenu
                            value={replyPermission}
                            onChange={setReplyPermission}
                            disabled={isSubmitting}
                            onPopoverOpenChange={(isOpen) =>
                                handleSubPopoverChange("permission", isOpen)
                            }
                        />

                        <div className="flex items-center gap-3">
                            {showCharCounter && (
                                <span
                                    className={cn(
                                        "text-xs tabular-nums",
                                        isOverLimit
                                            ? "text-destructive font-semibold"
                                            : "text-muted-foreground"
                                    )}
                                >
                                    {remainingChars}
                                </span>
                            )}

                            <Button
                                type="submit"
                                variant={canSubmit ? "default" : "outline"}
                                disabled={!canSubmit}
                                className="h-9.5 min-w-17 px-5 rounded-xl text-sm font-semibold"
                            >
                                {isSubmitting ? (
                                    <FontAwesomeIcon
                                        icon={faSpinner}
                                        className="animate-spin text-sm"
                                    />
                                ) : (
                                    "Post"
                                )}
                            </Button>
                        </div>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default ReplyPostModal;
