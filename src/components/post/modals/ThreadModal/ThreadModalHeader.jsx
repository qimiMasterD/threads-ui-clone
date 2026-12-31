import { CircleEllipsis, FileText } from "lucide-react";
import { DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

function ThreadModalHeader({
    title = "New thread",
    onCancel,
    disabled = false,
    showDrafts = true,
    className,
    ...props
}) {
    return (
        <div
            className={cn(
                "px-6 py-4 border-b border-border flex items-center justify-between gap-4 shrink-0",
                className
            )}
            {...props}
        >
            <button
                type="button"
                disabled={disabled}
                onClick={onCancel}
                className="text-[15px] text-foreground hover:opacity-70 transition-opacity cursor-pointer disabled:opacity-50"
            >
                Cancel
            </button>

            <DialogTitle className="text-base font-bold text-foreground">
                {title}
            </DialogTitle>

            <div className="flex items-center gap-3 text-foreground">
                {showDrafts && (
                    <button
                        type="button"
                        aria-label="Drafts"
                        title="Drafts"
                        className="p-1 rounded-full hover:bg-muted transition-colors cursor-pointer"
                    >
                        <FileText className="size-5" />
                    </button>
                )}
                <button
                    type="button"
                    aria-label="More options"
                    title="More options"
                    className="p-1 rounded-full hover:bg-muted transition-colors cursor-pointer"
                >
                    <CircleEllipsis className="size-5" />
                </button>
            </div>
        </div>
    );
}

export default ThreadModalHeader;
