import { useCallback, useRef } from "react";
import { useSelector } from "react-redux";
import { ChevronRight } from "lucide-react";
import UserAvatar from "@/components/UserAvatar";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
    ACCEPTED_MEDIA_TYPES,
    CHAR_COUNTER_THRESHOLD,
    CREATE_COMPOSER_TOOLS,
    MAX_MEDIA_FILES,
} from "@/constants/post";
import { useCreatePost } from "@/hooks/post";
import { selectCurrentUser } from "@/store/slices/authSlice";
import MediaPreviewList from "./MediaPreviewList";
import ThreadComposerToolbar from "./ThreadComposerToolbar";
import ThreadModalFooter from "./ThreadModalFooter";
import ThreadModalHeader from "./ThreadModalHeader";

function CreatePostModal({ open, onOpenChange }) {
    const currentUser = useSelector(selectCurrentUser);
    const textareaRef = useRef(null);
    const fileInputRef = useRef(null);

    const closeModal = useCallback(() => {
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
        isGhostPost,
        setIsGhostPost,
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
    } = useCreatePost({ onSuccess: closeModal });

    const currentUsername =
        currentUser?.username || currentUser?.name || "you";

    const handleOpenChange = (nextOpen) => {
        if (isSubmitting && !nextOpen) return;
        if (!nextOpen) {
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

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent>
                <ThreadModalHeader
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
                                    <input
                                        type="text"
                                        value={topic}
                                        disabled={isSubmitting}
                                        onChange={(e) =>
                                            setTopic(e.target.value)
                                        }
                                        placeholder="Community or topic"
                                        aria-label="Community or topic"
                                        className="flex-1 min-w-0 bg-transparent text-[15px] text-foreground placeholder:text-muted-foreground/70 outline-none disabled:opacity-50"
                                    />
                                </div>

                                <textarea
                                    ref={textareaRef}
                                    rows={1}
                                    value={content}
                                    disabled={isSubmitting}
                                    onChange={handleContentChange}
                                    placeholder="What's new?"
                                    aria-label="What's new?"
                                    autoFocus
                                    className="mt-1 w-full bg-transparent text-[15px] leading-relaxed text-foreground placeholder:text-muted-foreground/70 resize-none outline-none overflow-hidden disabled:opacity-50"
                                />

                                <MediaPreviewList
                                    items={mediaItems}
                                    onRemove={removeMedia}
                                    disabled={isSubmitting}
                                />

                                <ThreadComposerToolbar
                                    tools={CREATE_COMPOSER_TOOLS}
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
                                disabled={
                                    (!content.trim() &&
                                        mediaItems.length === 0) ||
                                    isSubmitting
                                }
                                className="text-sm text-muted-foreground/70 hover:text-muted-foreground transition-colors cursor-pointer disabled:cursor-default disabled:opacity-60"
                            >
                                Add to thread
                            </button>
                        </div>
                    </div>

                    <ThreadModalFooter
                        isGhostPost={isGhostPost}
                        onToggleGhostPost={() =>
                            setIsGhostPost((prev) => !prev)
                        }
                        isSubmitting={isSubmitting}
                        canSubmit={canSubmit}
                        remainingChars={remainingChars}
                        showCharCounter={
                            remainingChars <= CHAR_COUNTER_THRESHOLD
                        }
                        isOverLimit={isOverLimit}
                    />
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default CreatePostModal;
