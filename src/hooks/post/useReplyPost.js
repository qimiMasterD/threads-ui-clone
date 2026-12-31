import { useCallback, useState } from "react";
import { toast } from "@/components/ui/toast";
import { DEFAULT_REPLY_PERMISSION, MAX_POST_LENGTH } from "@/constants/post";
import postService from "@/services/postService";
import { extractErrorMessage } from "@/utils/error";
import { useMediaAttachments } from "./useMediaAttachments";

export function useReplyPost({ postId, onSuccess } = {}) {
    const [content, setContent] = useState("");
    const [topic, setTopic] = useState("");
    const [replyPermission, setReplyPermission] = useState(
        DEFAULT_REPLY_PERMISSION
    );
    const [isSubmitting, setIsSubmitting] = useState(false);

    const {
        mediaItems,
        addMediaFiles,
        removeMedia,
        clearMedia,
        getFiles,
        canAddMoreMedia,
    } = useMediaAttachments();

    const reset = useCallback(() => {
        clearMedia();
        setContent("");
        setTopic("");
        setReplyPermission(DEFAULT_REPLY_PERMISSION);
    }, [clearMedia]);

    const remainingChars = MAX_POST_LENGTH - content.length;
    const isOverLimit = remainingChars < 0;
    const hasContent = content.trim().length > 0;
    const canSubmit = Boolean(postId) && hasContent && !isOverLimit && !isSubmitting;

    const handleSubmit = useCallback(
        async (e) => {
            e.preventDefault();
            if (!canSubmit) return;

            setIsSubmitting(true);
            try {
                const response = await postService.createReply(postId, {
                    content: content.trim(),
                    files: getFiles(),
                    replyPermission,
                    topicName: topic.trim(),
                });

                if (response?.data) {
                    window.dispatchEvent(
                        new CustomEvent("reply:created", {
                            detail: response.data,
                        })
                    );
                }

                reset();
                onSuccess?.(response?.data);
            } catch (err) {
                toast.error(extractErrorMessage(err, "Failed to post reply"));
            } finally {
                setIsSubmitting(false);
            }
        },
        [
            canSubmit,
            postId,
            content,
            getFiles,
            replyPermission,
            topic,
            reset,
            onSuccess,
        ]
    );

    return {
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
    };
}

export default useReplyPost;
