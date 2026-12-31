import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "@/components/ui/toast";
import { MAX_MEDIA_FILES } from "@/constants/post";
import { isVideoFile } from "@/utils/formatters";

/**
 * Manages local media file attachments (up to `MAX_MEDIA_FILES`) with
 * blob preview URLs and automatic `URL.revokeObjectURL` cleanup.
 */
export function useMediaAttachments({ maxFiles = MAX_MEDIA_FILES } = {}) {
    const [mediaItems, setMediaItems] = useState([]);
    const mediaItemsRef = useRef([]);

    const revokeItems = useCallback((items) => {
        items.forEach((item) => {
            if (item?.previewUrl) {
                URL.revokeObjectURL(item.previewUrl);
            }
        });
    }, []);

    const addMediaFiles = useCallback(
        (fileList) => {
            const incoming = Array.from(fileList || []);
            if (incoming.length === 0) return;

            const current = mediaItemsRef.current;
            const remainingSlots = maxFiles - current.length;

            if (remainingSlots <= 0) {
                toast.error(`You can attach up to ${maxFiles} media files.`);
                return;
            }

            if (incoming.length > remainingSlots) {
                toast.info(
                    `Only ${maxFiles} media files are allowed. Extra files were skipped.`
                );
            }

            const accepted = incoming.slice(0, remainingSlots).map((file) => ({
                id: `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2)}`,
                file,
                previewUrl: URL.createObjectURL(file),
                isVideo: isVideoFile(file),
            }));

            const next = [...current, ...accepted];
            mediaItemsRef.current = next;
            setMediaItems(next);
        },
        [maxFiles]
    );

    const removeMedia = useCallback(
        (id) => {
            const current = mediaItemsRef.current;
            const target = current.find((item) => item.id === id);
            if (target) {
                revokeItems([target]);
            }

            const next = current.filter((item) => item.id !== id);
            mediaItemsRef.current = next;
            setMediaItems(next);
        },
        [revokeItems]
    );

    const clearMedia = useCallback(() => {
        revokeItems(mediaItemsRef.current);
        mediaItemsRef.current = [];
        setMediaItems([]);
    }, [revokeItems]);

    const getFiles = useCallback(
        () => mediaItemsRef.current.map((item) => item.file),
        []
    );

    // Ensure all remaining blob URLs are revoked if the component unmounts
    useEffect(() => {
        return () => {
            revokeItems(mediaItemsRef.current);
            mediaItemsRef.current = [];
        };
    }, [revokeItems]);

    return {
        mediaItems,
        addMediaFiles,
        removeMedia,
        clearMedia,
        getFiles,
        canAddMoreMedia: mediaItems.length < maxFiles,
    };
}

export default useMediaAttachments;
