import { useSelector } from "react-redux";
import UserAvatar from "@/components/UserAvatar";
import { Button } from "@/components/ui/button";
import { selectCurrentUser } from "@/store/slices/authSlice";

function PostComposer({ onOpenCreate }) {
    const currentUser = useSelector(selectCurrentUser);

    return (
        <div className="px-6 py-4 border-b border-border flex items-center gap-3.5">
            <UserAvatar
                src={currentUser?.avatar_url}
                alt={currentUser?.username || "Your avatar"}
            />

            <button
                type="button"
                onClick={onOpenCreate}
                className="flex-1 text-[15px] text-muted-foreground hover:text-muted-foreground/80 text-left py-1.5 cursor-text"
            >
                What&apos;s new?
            </button>

            <Button
                type="button"
                variant="outline"
                onClick={onOpenCreate}
                className="h-9 px-4 rounded-xl text-sm font-semibold border-border bg-card text-foreground hover:bg-muted"
            >
                Post
            </Button>
        </div>
    );
}

export default PostComposer;
