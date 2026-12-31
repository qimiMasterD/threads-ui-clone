import { useCallback, useRef, useState } from "react";
import { toBlob, toPng } from "html-to-image";
import { toast } from "@/components/ui/toast";
import { extractErrorMessage } from "@/utils/error";

const IMAGE_TOAST_TIMEOUT_MS = 2000;

async function captureWithFallback(captureFn, node, backgroundColor) {
    try {
        return await captureFn(node, {
            pixelRatio: 2,
            cacheBust: true,
            backgroundColor,
        });
    } catch {
        // Retry without font inlining / cache-busting if external assets block CORS
        return await captureFn(node, {
            pixelRatio: 2,
            backgroundColor,
            skipFonts: true,
        });
    }
}

export function useCopyPostImage({ postId, onCopySuccess } = {}) {
    const captureRef = useRef(null);

    const [theme, setTheme] = useState("light");
    const [showMetrics, setShowMetrics] = useState(true);
    const [format, setFormat] = useState("auto");
    const [exportingAction, setExportingAction] = useState(null);

    const reset = useCallback(() => {
        setTheme("light");
        setShowMetrics(true);
        setFormat("auto");
        setExportingAction(null);
    }, []);

    const handleDownload = useCallback(async () => {
        const node = captureRef.current;
        if (!node || exportingAction) return;

        setExportingAction("download");
        try {
            const backgroundColor = getComputedStyle(node).backgroundColor;
            const dataUrl = await captureWithFallback(
                toPng,
                node,
                backgroundColor
            );
            const link = document.createElement("a");
            link.download = `threads-posts-${postId}.png`;
            link.href = dataUrl;
            link.click();

            toast.success("Image downloaded", {
                timeout: IMAGE_TOAST_TIMEOUT_MS,
            });
        } catch (err) {
            toast.error(
                extractErrorMessage(err, "Failed to download image")
            );
        } finally {
            setExportingAction(null);
        }
    }, [postId, exportingAction]);

    const handleCopy = useCallback(async () => {
        const node = captureRef.current;
        if (!node || exportingAction) return;

        if (
            !navigator.clipboard?.write ||
            typeof ClipboardItem === "undefined"
        ) {
            toast.error("Your browser does not support copying images.");
            return;
        }

        setExportingAction("copy");
        try {
            const backgroundColor = getComputedStyle(node).backgroundColor;
            const blob = await captureWithFallback(
                toBlob,
                node,
                backgroundColor
            );
            if (!blob) {
                throw new Error("Failed to generate image");
            }

            await navigator.clipboard.write([
                new ClipboardItem({ "image/png": blob }),
            ]);

            toast.success("Image copied to clipboard", {
                timeout: IMAGE_TOAST_TIMEOUT_MS,
            });
            onCopySuccess?.();
        } catch (err) {
            toast.error(extractErrorMessage(err, "Failed to copy image"));
        } finally {
            setExportingAction(null);
        }
    }, [exportingAction, onCopySuccess]);

    return {
        captureRef,
        theme,
        setTheme,
        showMetrics,
        setShowMetrics,
        format,
        setFormat,
        exportingAction,
        isExporting: Boolean(exportingAction),
        reset,
        handleDownload,
        handleCopy,
    };
}

export default useCopyPostImage;
