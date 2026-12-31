import { useState } from "react";
import { Search } from "lucide-react";
import CopyLinkButton from "@/components/CopyLinkButton";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { SHARE_POST_ACTIONS } from "@/constants/post";

function ShareActionContent({ icon: Icon, label }) {
    return (
        <>
            <span className="size-13 rounded-full bg-muted group-hover:bg-accent text-foreground flex items-center justify-center transition-colors">
                <Icon className="size-5.5" />
            </span>
            <span className="text-xs font-medium text-foreground text-center leading-tight">
                {label}
            </span>
        </>
    );
}

function SharePostModal({
    open,
    onOpenChange,
    postUrl = "",
    onCopyAsImage,
    onEmbedCode,
}) {
    const [searchQuery, setSearchQuery] = useState("");

    const handleOpenChange = (nextOpen) => {
        if (!nextOpen) {
            setSearchQuery("");
        }
        onOpenChange?.(nextOpen);
    };

    const handleActionClick = (actionId) => {
        if (actionId === "copy_as_image") {
            onCopyAsImage?.();
        } else if (actionId === "embed_code") {
            onEmbedCode?.();
        }
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="max-w-135">
                {/* Header */}
                <div className="px-5 py-4 border-b border-border grid grid-cols-3 items-center shrink-0">
                    <button
                        type="button"
                        onClick={() => handleOpenChange(false)}
                        className="justify-self-start text-[15px] text-foreground hover:opacity-70 transition-opacity cursor-pointer"
                    >
                        Cancel
                    </button>

                    <DialogTitle className="justify-self-center text-base font-bold text-foreground">
                        Send to
                    </DialogTitle>

                    <span aria-hidden="true" />
                </div>

                {/* Search Input */}
                <div className="px-5 pt-4 pb-2 shrink-0">
                    <div className="h-11 px-4 rounded-full border border-border bg-background flex items-center gap-2.5 focus-within:border-foreground/40 transition-colors">
                        <Search className="size-4.5 text-muted-foreground shrink-0" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search for Threads profiles"
                            aria-label="Search for Threads profiles"
                            className="flex-1 min-w-0 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/75 outline-none"
                        />
                    </div>
                </div>

                {/* Suggested Profiles Area (intentionally empty until API is ready) */}
                <div className="flex-1 min-h-56 overflow-y-auto px-5 py-4" />

                {/* Share Actions Footer */}
                <div className="px-5 py-4 border-t border-border flex items-start justify-center gap-6 shrink-0">
                    {SHARE_POST_ACTIONS.map((action) => {
                        const actionClass =
                            "group flex flex-col items-center gap-2 w-24 cursor-pointer";

                        if (action.id === "copy_link" && postUrl) {
                            return (
                                <CopyLinkButton
                                    key={action.id}
                                    url={postUrl}
                                    onCopied={() => handleOpenChange(false)}
                                    className={actionClass}
                                >
                                    <ShareActionContent
                                        icon={action.icon}
                                        label={action.label}
                                    />
                                </CopyLinkButton>
                            );
                        }

                        return (
                            <button
                                key={action.id}
                                type="button"
                                onClick={() => handleActionClick(action.id)}
                                className={actionClass}
                            >
                                <ShareActionContent
                                    icon={action.icon}
                                    label={action.label}
                                />
                            </button>
                        );
                    })}
                </div>
            </DialogContent>
        </Dialog>
    );
}

export default SharePostModal;
