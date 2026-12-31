import { useCallback, useId } from "react";
import { Download } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { COPY_IMAGE_THEMES } from "@/constants/post";
import { useCopyPostImage } from "@/hooks/post";
import { cn } from "@/lib/utils";
import ImageFormatMenu from "./ImageFormatMenu";
import PostImageCard from "./PostImageCard";

function CopyAsImageModal({
    open,
    onOpenChange,
    post,
    likesCount,
    repostsCount,
}) {
    const metricsCheckboxId = useId();

    const handleClose = useCallback(() => {
        onOpenChange?.(false);
    }, [onOpenChange]);

    const {
        captureRef,
        theme,
        setTheme,
        showMetrics,
        setShowMetrics,
        format,
        setFormat,
        exportingAction,
        isExporting,
        reset,
        handleDownload,
        handleCopy,
    } = useCopyPostImage({
        postId: post?.id,
        onCopySuccess: handleClose,
    });

    const handleOpenChange = (nextOpen) => {
        if (isExporting && !nextOpen) return;
        if (!nextOpen) {
            reset();
        }
        onOpenChange?.(nextOpen);
    };

    const themeClass = theme === "dark" ? "dark" : "light";

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="max-w-150">
                <DialogTitle className="sr-only">
                    Copy post as image
                </DialogTitle>

                {/* Preview Stage */}
                <div
                    className={cn(
                        themeClass,
                        "flex-1 overflow-y-auto bg-muted transition-colors"
                    )}
                >
                    <div className="mx-auto w-full max-w-130">
                        <PostImageCard
                            ref={captureRef}
                            post={post}
                            theme={theme}
                            showMetrics={showMetrics}
                            format={format}
                            likesCountOverride={likesCount}
                            repostsCountOverride={repostsCount}
                        />
                    </div>

                    {/* Light / Dark Theme Circle Buttons */}
                    <div className="px-5 pb-4 pt-1 flex items-center gap-2.5">
                        {COPY_IMAGE_THEMES.map((item) => {
                            const isActive = theme === item.id;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    disabled={isExporting}
                                    onClick={() => setTheme(item.id)}
                                    aria-label={item.label}
                                    aria-pressed={isActive}
                                    title={item.label}
                                    className={cn(
                                        "size-7 rounded-full border transition-all cursor-pointer disabled:opacity-50",
                                        item.swatchClass,
                                        isActive &&
                                            "ring-2 ring-blue-500 ring-offset-2 ring-offset-muted"
                                    )}
                                />
                            );
                        })}
                    </div>
                </div>

                {/* Bottom Controls Bar */}
                <div className="px-5 py-3.5 border-t border-border bg-card flex items-center justify-between gap-3 shrink-0">
                    {/* Show Metrics Checkbox */}
                    <label
                        htmlFor={metricsCheckboxId}
                        className="inline-flex items-center gap-2.5 text-sm font-medium text-foreground select-none cursor-pointer"
                    >
                        <Checkbox
                            id={metricsCheckboxId}
                            checked={showMetrics}
                            disabled={isExporting}
                            onCheckedChange={(checked) =>
                                setShowMetrics(Boolean(checked))
                            }
                        />
                        <span>Show metrics</span>
                    </label>

                    {/* Format Selector (Auto / Square / Instagram post) */}
                    <ImageFormatMenu
                        value={format}
                        onChange={setFormat}
                        disabled={isExporting}
                    />

                    {/* Download & Copy Buttons */}
                    <div className="flex items-center gap-2 shrink-0">
                        <Button
                            type="button"
                            variant="outline"
                            disabled={isExporting}
                            onClick={handleDownload}
                            aria-label="Download image"
                            title="Download image"
                            className="h-9.5 w-10.5 p-0 rounded-xl border-border bg-card text-foreground hover:bg-muted"
                        >
                            {exportingAction === "download" ? (
                                <FontAwesomeIcon
                                    icon={faSpinner}
                                    className="animate-spin text-sm"
                                />
                            ) : (
                                <Download className="size-4.5" />
                            )}
                        </Button>

                        <Button
                            type="button"
                            disabled={isExporting}
                            onClick={handleCopy}
                            className="h-9.5 min-w-18 px-5 rounded-xl text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
                        >
                            {exportingAction === "copy" ? (
                                <FontAwesomeIcon
                                    icon={faSpinner}
                                    className="animate-spin text-sm"
                                />
                            ) : (
                                "Copy"
                            )}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}

export default CopyAsImageModal;
