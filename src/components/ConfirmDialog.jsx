import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/**
 * Reusable confirmation modal.
 * Places Confirm on the left and Cancel on the right, automatically focusing
 * Cancel when opened so accidental Enter presses do not trigger destructive actions.
 */
function ConfirmDialog({
    open,
    onOpenChange,
    title,
    description,
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    destructive = false,
    isLoading = false,
    onConfirm,
    onCancel,
    children,
    className,
    ...props
}) {
    const cancelButtonRef = useRef(null);

    const handleOpenChange = (nextOpen) => {
        if (!nextOpen) {
            onCancel?.();
        }
        onOpenChange?.(nextOpen);
    };

    const handleCancelClick = () => {
        handleOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent
                initialFocus={cancelButtonRef}
                className={cn("max-w-95", className)}
                {...props}
            >
                <div className="px-6 pt-6 pb-5 text-center flex flex-col items-center gap-2">
                    {title && (
                        <DialogTitle className="text-base font-bold text-foreground">
                            {title}
                        </DialogTitle>
                    )}

                    {description && (
                        <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
                            {description}
                        </DialogDescription>
                    )}

                    {children}
                </div>

                {/* Action Row: Confirm (Left) | Cancel (Right, auto-focused) */}
                <div className="grid grid-cols-2 border-t border-border divide-x divide-border">
                    <button
                        type="button"
                        disabled={isLoading}
                        onClick={onConfirm}
                        className={cn(
                            "h-13 px-4 text-[15px] font-semibold flex items-center justify-center transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-60",
                            destructive
                                ? "text-destructive hover:bg-destructive/10"
                                : "text-foreground hover:bg-accent"
                        )}
                    >
                        {isLoading ? (
                            <FontAwesomeIcon
                                icon={faSpinner}
                                className="animate-spin text-sm"
                            />
                        ) : (
                            confirmLabel
                        )}
                    </button>

                    <button
                        ref={cancelButtonRef}
                        type="button"
                        onClick={handleCancelClick}
                        className="h-13 px-4 text-[15px] font-medium text-foreground hover:bg-accent transition-colors cursor-pointer outline-none focus-visible:bg-accent"
                    >
                        {cancelLabel}
                    </button>
                </div>
            </DialogContent>
        </Dialog>
    );
}

export default ConfirmDialog;
