import { useSelector } from "react-redux";
import { Image, Maximize2 } from "lucide-react";
import UserAvatar from "@/components/UserAvatar";
import { cn } from "@/lib/utils";
import { selectCurrentUser } from "@/store/slices/authSlice";

function PostReplyBar({ username, onOpenReply, className }) {
    const currentUser = useSelector(selectCurrentUser);
    const targetUsername = username || "user";

    const handleTriggerClick = (e) => {
        e.stopPropagation();
        onOpenReply?.();
    };

    return (
        <div
            onClick={onOpenReply}
            className={cn("px-6 pt-1 pb-4 cursor-pointer", className)}
        >
            <button
                type="button"
                onClick={handleTriggerClick}
                aria-label={`Reply to ${targetUsername}`}
                className="w-full rounded-full bg-muted/50 hover:bg-muted/75 border border-border/80 px-2.5 py-2 flex items-center gap-3 transition-colors cursor-text"
            >
                <UserAvatar
                    src={currentUser?.avatar_url}
                    alt={currentUser?.username || "Your avatar"}
                    className="size-8"
                />

                <span className="flex-1 text-left text-[15px] text-muted-foreground truncate">
                    Reply to {targetUsername}...
                </span>

                <span
                    aria-hidden="true"
                    className="flex items-center gap-3 pr-2 text-muted-foreground/80 shrink-0"
                >
                    <Image className="size-4.5" />
                    <span className="px-1 py-0.5 rounded border border-current text-[10px] font-bold leading-none tracking-tight">
                        GIF
                    </span>
                    <Maximize2 className="size-4.5" />
                </span>
            </button>
        </div>
    );
}

export default PostReplyBar;
