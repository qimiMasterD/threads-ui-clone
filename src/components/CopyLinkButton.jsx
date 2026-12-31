import { CopyToClipboard } from "react-copy-to-clipboard";
import { toast } from "@/components/ui/toast";

const COPY_TOAST_TIMEOUT_MS = 2000;

function CopyLinkButton({
    url,
    onCopied,
    children,
    className,
    ...props
}) {
    const handleCopy = (_text, copied) => {
        if (copied) {
            toast.success("Link copied to clipboard", {
                timeout: COPY_TOAST_TIMEOUT_MS,
            });
        } else {
            toast.error("Failed to copy link", {
                timeout: COPY_TOAST_TIMEOUT_MS,
            });
        }
        onCopied?.(copied);
    };

    return (
        <CopyToClipboard text={url} onCopy={handleCopy}>
            <button type="button" className={className} {...props}>
                {children}
            </button>
        </CopyToClipboard>
    );
}

export default CopyLinkButton;
