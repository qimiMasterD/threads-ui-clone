import { X } from "lucide-react";

function MediaPreviewList({ items, onRemove, disabled = false }) {
    if (!items || items.length === 0) return null;

    if (items.length === 1) {
        const item = items[0];
        return (
            <div className="mt-2.5">
                <div className="relative inline-block max-w-full rounded-xl border border-border overflow-hidden bg-muted">
                    {item.isVideo ? (
                        <video
                            src={item.previewUrl}
                            controls
                            playsInline
                            muted
                            className="max-h-72 max-w-full object-contain bg-black"
                        />
                    ) : (
                        <img
                            src={item.previewUrl}
                            alt={item.file.name}
                            className="max-h-72 max-w-full object-cover block"
                        />
                    )}

                    <button
                        type="button"
                        disabled={disabled}
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.file.name}`}
                        title="Remove"
                        className="absolute top-2 right-2 size-7 rounded-full bg-black/70 text-white hover:bg-black/85 flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
                    >
                        <X className="size-4" />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1">
            {items.map((item) => (
                <div
                    key={item.id}
                    className="relative shrink-0 h-52 max-w-56 rounded-xl border border-border overflow-hidden bg-muted"
                >
                    {item.isVideo ? (
                        <video
                            src={item.previewUrl}
                            controls
                            playsInline
                            muted
                            className="h-full w-auto max-w-56 object-cover bg-black"
                        />
                    ) : (
                        <img
                            src={item.previewUrl}
                            alt={item.file.name}
                            className="h-full w-auto max-w-56 object-cover block"
                        />
                    )}

                    <button
                        type="button"
                        disabled={disabled}
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.file.name}`}
                        title="Remove"
                        className="absolute top-2 right-2 size-7 rounded-full bg-black/70 text-white hover:bg-black/85 flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
                    >
                        <X className="size-4" />
                    </button>
                </div>
            ))}
        </div>
    );
}

export default MediaPreviewList;
