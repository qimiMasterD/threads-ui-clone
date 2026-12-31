import { Ghost, SlidersHorizontal, Star } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function ThreadModalFooter({
    isGhostPost,
    onToggleGhostPost,
    isSubmitting = false,
    canSubmit = true,
    remainingChars,
    showCharCounter = false,
    isOverLimit = false,
    submitLabel = "Post",
    className,
    ...props
}) {
    return (
        <div
            className={cn(
                "px-6 py-4 border-t border-border/60 flex items-center justify-between gap-3 shrink-0",
                className
            )}
            {...props}
        >
            <div className="flex items-center gap-4 min-w-0">
                <button
                    type="button"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer truncate"
                >
                    <SlidersHorizontal className="size-4 shrink-0" />
                    <span className="truncate">Post options</span>
                </button>

                <button
                    type="button"
                    className="hidden sm:inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer truncate"
                >
                    <Star className="size-4 shrink-0" />
                    <span className="truncate">Threads Friends</span>
                </button>
            </div>

            <div className="flex items-center gap-3 shrink-0">
                {showCharCounter && (
                    <span
                        className={cn(
                            "text-xs font-medium tabular-nums",
                            isOverLimit
                                ? "text-destructive"
                                : "text-muted-foreground"
                        )}
                    >
                        {remainingChars}
                    </span>
                )}

                {/* Ghost Post Switch */}
                <button
                    type="button"
                    role="switch"
                    aria-checked={isGhostPost}
                    aria-label="Toggle ghost post"
                    title="Ghost post"
                    disabled={isSubmitting}
                    onClick={onToggleGhostPost}
                    className={cn(
                        "relative inline-flex items-center w-13 h-8 rounded-full p-1 transition-colors cursor-pointer disabled:opacity-50",
                        isGhostPost ? "bg-primary" : "bg-muted"
                    )}
                >
                    <span
                        className={cn(
                            "size-6 rounded-full bg-card text-muted-foreground shadow-xs flex items-center justify-center transition-transform duration-150",
                            isGhostPost && "translate-x-5 text-foreground"
                        )}
                    >
                        <Ghost className="size-3.5" />
                    </span>
                </button>

                <Button
                    type="submit"
                    disabled={!canSubmit}
                    className="h-9.5 min-w-17 px-5 rounded-full text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
                >
                    {isSubmitting ? (
                        <FontAwesomeIcon
                            icon={faSpinner}
                            className="animate-spin text-sm"
                        />
                    ) : (
                        submitLabel
                    )}
                </Button>
            </div>
        </div>
    );
}

export default ThreadModalFooter;
