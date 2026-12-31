import { useCallback, useEffect, useRef, useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { EMBED_THEMES } from "@/constants/post";
import { cn } from "@/lib/utils";
import {
    getPostEmbedCode,
    getPostEmbedUrl,
    normalizePost,
} from "@/utils/post";

const MIN_PREVIEW_HEIGHT = 180;
const MAX_PREVIEW_HEIGHT = 440;
const DEFAULT_PREVIEW_HEIGHT = 240;

function EmbedModal({ open, onOpenChange, post }) {
    const [theme, setTheme] = useState("auto");
    const [copied, setCopied] = useState(false);
    const [iframeHeight, setIframeHeight] = useState(DEFAULT_PREVIEW_HEIGHT);
    const iframeRef = useRef(null);
    const copiedTimerRef = useRef(null);

    const postId = post?.id;

    const syncIframeTheme = useCallback((targetTheme) => {
        iframeRef.current?.contentWindow?.postMessage(
            { type: "threads-embed-theme", theme: targetTheme },
            window.location.origin
        );
    }, []);

    useEffect(() => {
        if (!open) return;
        syncIframeTheme(theme);
    }, [open, theme, syncIframeTheme]);

    useEffect(() => {
        if (!open || !postId) return;

        const handleMessage = (event) => {
            if (event.origin !== window.location.origin) return;
            const data = event.data;
            if (
                data?.type !== "threads-embed-resize" ||
                String(data.postId) !== String(postId)
            ) {
                return;
            }

            const measured = Number(data.height);
            if (!Number.isNaN(measured) && measured > 0) {
                const clamped = Math.min(
                    MAX_PREVIEW_HEIGHT,
                    Math.max(MIN_PREVIEW_HEIGHT, measured)
                );
                setIframeHeight(clamped);
            }
        };

        window.addEventListener("message", handleMessage);
        return () => window.removeEventListener("message", handleMessage);
    }, [open, postId]);

    useEffect(() => {
        return () => {
            if (copiedTimerRef.current) {
                clearTimeout(copiedTimerRef.current);
            }
        };
    }, []);

    if (!post) return null;

    const { username } = normalizePost(post);
    const previewUrl = getPostEmbedUrl(username, post.id);
    const embedUrl = getPostEmbedUrl(username, post.id, theme);
    const embedCode = getPostEmbedCode(embedUrl);

    const handleOpenChange = (nextOpen) => {
        if (!nextOpen) {
            if (copiedTimerRef.current) {
                clearTimeout(copiedTimerRef.current);
                copiedTimerRef.current = null;
            }
            setCopied(false);
            setIframeHeight(DEFAULT_PREVIEW_HEIGHT);
        }
        onOpenChange?.(nextOpen);
    };

    const handleCopied = (_text, result) => {
        if (!result) return;

        setCopied(true);
        toast.info("Embed code copied", { timeout: 2000 });

        if (copiedTimerRef.current) {
            clearTimeout(copiedTimerRef.current);
        }
        copiedTimerRef.current = setTimeout(() => {
            copiedTimerRef.current = null;
            setCopied(false);
        }, 2000);
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="max-w-145 p-5 gap-4">
                <DialogTitle className="sr-only">Get embed code</DialogTitle>

                {/* Theme Switcher: Light | Dark | Auto */}
                <div
                    role="tablist"
                    aria-label="Embed theme"
                    className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-muted border border-border/60 shrink-0"
                >
                    {EMBED_THEMES.map((item) => {
                        const isActive = item.id === theme;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setTheme(item.id)}
                                className={cn(
                                    "h-9 rounded-lg text-sm font-semibold transition-all cursor-pointer",
                                    isActive
                                        ? "bg-card text-foreground shadow-xs border border-border"
                                        : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                </div>

                {/* Live Iframe Preview (stable src, theme synced via postMessage) */}
                <div className="rounded-2xl border border-border overflow-hidden bg-muted/40">
                    <iframe
                        ref={iframeRef}
                        src={previewUrl}
                        onLoad={() => syncIframeTheme(theme)}
                        title={`Embedded thread by ${username}`}
                        style={{ height: `${iframeHeight}px` }}
                        className="w-full block border-0 transition-[height] duration-150"
                    />
                </div>

                {/* Embed Code Box + Copy Button */}
                <div className="rounded-2xl bg-muted/70 border border-border p-1.5 pl-3.5 flex items-center gap-3 shrink-0">
                    <code className="flex-1 min-w-0 truncate text-sm text-foreground font-sans select-all">
                        {embedCode}
                    </code>

                    <CopyToClipboard text={embedCode} onCopy={handleCopied}>
                        <Button
                            type="button"
                            className="h-9.5 min-w-20 px-5 rounded-xl text-sm font-semibold shrink-0"
                        >
                            {copied ? "Copied" : "Copy"}
                        </Button>
                    </CopyToClipboard>
                </div>
            </DialogContent>
        </Dialog>
    );
}

export default EmbedModal;
