import { useState } from "react";
import {
    QuoteBubbleIcon,
    RepostArrowsIcon,
    RepostedCheckIcon,
} from "@/components/icons";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { formatCount } from "@/utils/formatters";

function RepostMenu({ repostsCount, reposted, onToggleRepost, onQuote }) {
    const [open, setOpen] = useState(false);

    const numericCount = Number(repostsCount);
    const shouldShowCount =
        repostsCount !== undefined &&
        repostsCount !== null &&
        !Number.isNaN(numericCount) &&
        numericCount > 0;

    const handleRepostClick = () => {
        setOpen(false);
        onToggleRepost?.();
    };

    const handleQuoteClick = () => {
        setOpen(false);
        onQuote?.();
    };

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
                type="button"
                aria-label={reposted ? "Remove repost" : "Repost"}
                title={reposted ? "Reposted" : "Repost"}
                className={cn(
                    "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs transition-colors cursor-pointer hover:bg-muted",
                    open && "bg-muted text-foreground",
                    reposted
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                )}
            >
                {reposted ? (
                    <RepostedCheckIcon className="size-4.5" />
                ) : (
                    <RepostArrowsIcon className="size-4.5" />
                )}
                {shouldShowCount && <span>{formatCount(numericCount)}</span>}
            </PopoverTrigger>

            <PopoverContent
                side="bottom"
                align="start"
                sideOffset={8}
                className="w-56 p-1.5 rounded-2xl"
            >
                <div className="flex flex-col">
                    <button
                        type="button"
                        onClick={handleRepostClick}
                        className={cn(
                            "flex items-center justify-between px-3.5 py-3 rounded-xl text-[15px] font-medium transition-colors cursor-pointer",
                            reposted
                                ? "text-destructive hover:bg-destructive/10"
                                : "text-foreground hover:bg-accent"
                        )}
                    >
                        <span>{reposted ? "Remove" : "Repost"}</span>
                        <RepostArrowsIcon className="size-4.75 shrink-0" />
                    </button>

                    <button
                        type="button"
                        onClick={handleQuoteClick}
                        className="flex items-center justify-between px-3.5 py-3 rounded-xl text-[15px] font-medium text-foreground hover:bg-accent transition-colors cursor-pointer"
                    >
                        <span>Quote</span>
                        <QuoteBubbleIcon className="size-4.75 shrink-0" />
                    </button>
                </div>
            </PopoverContent>
        </Popover>
    );
}

export default RepostMenu;
