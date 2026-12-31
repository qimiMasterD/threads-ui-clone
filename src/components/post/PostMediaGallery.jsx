import { cn } from "@/lib/utils";
import { isVideoUrl } from "@/utils/formatters";

function PostMediaGallery({
    mediaUrls,
    postId,
    altPrefix = "Post media",
    compact = false,
    className,
}) {
    if (!Array.isArray(mediaUrls) || mediaUrls.length === 0) return null;

    if (mediaUrls.length === 1) {
        const url = mediaUrls[0];
        return (
            <div
                className={cn(
                    compact ? "mt-2.5" : "mt-3",
                    "rounded-xl border border-border overflow-hidden bg-muted",
                    className
                )}
            >
                {isVideoUrl(url) ? (
                    <video
                        src={url}
                        controls
                        playsInline
                        preload="metadata"
                        className={cn(
                            "w-full object-contain bg-black",
                            compact ? "max-h-72" : "max-h-115"
                        )}
                    />
                ) : (
                    <img
                        src={url}
                        alt={altPrefix}
                        loading="lazy"
                        className={cn(
                            "w-full object-cover",
                            compact ? "max-h-72" : "max-h-105"
                        )}
                    />
                )}
            </div>
        );
    }

    const itemSizeClass = compact
        ? "h-52 max-w-56"
        : "h-64 sm:h-72 max-w-65";
    const mediaMaxWidthClass = compact ? "max-w-56" : "max-w-65";

    return (
        <div
            className={cn(
                compact ? "mt-2.5 gap-2" : "mt-3 gap-2.5",
                "flex overflow-x-auto pb-1",
                className
            )}
        >
            {mediaUrls.map((url, index) => (
                <div
                    key={`${postId}-media-${index}`}
                    className={cn(
                        "shrink-0 rounded-xl border border-border overflow-hidden bg-muted",
                        itemSizeClass
                    )}
                >
                    {isVideoUrl(url) ? (
                        <video
                            src={url}
                            controls
                            playsInline
                            preload="metadata"
                            className={cn(
                                "h-full w-auto object-cover bg-black",
                                mediaMaxWidthClass
                            )}
                        />
                    ) : (
                        <img
                            src={url}
                            alt={`${altPrefix} (${index + 1})`}
                            loading="lazy"
                            className={cn(
                                "h-full w-auto object-cover",
                                mediaMaxWidthClass
                            )}
                        />
                    )}
                </div>
            ))}
        </div>
    );
}

export default PostMediaGallery;
