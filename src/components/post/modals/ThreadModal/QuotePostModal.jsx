import { useRef, useState } from "react";
import { useSelector } from "react-redux";
import { ChevronRight } from "lucide-react";
import UserAvatar from "@/components/UserAvatar";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { QUOTE_COMPOSER_TOOLS } from "@/constants/post";
import { selectCurrentUser } from "@/store/slices/authSlice";
import QuotedPostPreview from "../../QuotedPostPreview";
import ThreadComposerToolbar from "./ThreadComposerToolbar";
import ThreadModalFooter from "./ThreadModalFooter";
import ThreadModalHeader from "./ThreadModalHeader";

function QuotePostModal({ open, onOpenChange, post }) {
    const currentUser = useSelector(selectCurrentUser);
    const textareaRef = useRef(null);

    const [content, setContent] = useState("");
    const [topic, setTopic] = useState("");
    const [isGhostPost, setIsGhostPost] = useState(false);

    const currentUsername =
        currentUser?.username || currentUser?.name || "you";

    const resetDraft = () => {
        setContent("");
        setTopic("");
        setIsGhostPost(false);
        if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
        }
    };

    const handleOpenChange = (nextOpen) => {
        if (!nextOpen) {
            resetDraft();
        }
        onOpenChange?.(nextOpen);
    };

    const handleContentChange = (e) => {
        setContent(e.target.value);
        const el = e.target;
        el.style.height = "auto";
        el.style.height = `${el.scrollHeight}px`;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        toast.info("Quote posting is coming soon.");
        handleOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent>
                <ThreadModalHeader onCancel={() => handleOpenChange(false)} />

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col flex-1 min-h-0"
                >
                    <div className="flex-1 overflow-y-auto px-6 py-4">
                        <div className="flex gap-3">
                            <div className="flex flex-col items-center shrink-0">
                                <UserAvatar
                                    src={currentUser?.avatar_url}
                                    alt={currentUsername}
                                />
                                <div
                                    aria-hidden="true"
                                    className="w-0.5 flex-1 min-h-6 bg-border rounded-full mt-2"
                                />
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-1 min-w-0">
                                    <span className="font-semibold text-[15px] text-foreground shrink-0">
                                        {currentUsername}
                                    </span>
                                    <ChevronRight className="size-3.5 text-muted-foreground/70 shrink-0" />
                                    <input
                                        type="text"
                                        value={topic}
                                        onChange={(e) =>
                                            setTopic(e.target.value)
                                        }
                                        placeholder="Community or topic"
                                        aria-label="Community or topic"
                                        className="flex-1 min-w-0 bg-transparent text-[15px] text-foreground placeholder:text-muted-foreground/70 outline-none"
                                    />
                                </div>

                                <textarea
                                    ref={textareaRef}
                                    rows={1}
                                    value={content}
                                    onChange={handleContentChange}
                                    placeholder="Share your thoughts..."
                                    aria-label="Share your thoughts"
                                    autoFocus
                                    className="mt-1 w-full bg-transparent text-[15px] leading-relaxed text-foreground placeholder:text-muted-foreground/70 resize-none outline-none overflow-hidden"
                                />

                                <ThreadComposerToolbar
                                    tools={QUOTE_COMPOSER_TOOLS}
                                />

                                <QuotedPostPreview post={post} />
                            </div>
                        </div>
                    </div>

                    <ThreadModalFooter
                        isGhostPost={isGhostPost}
                        onToggleGhostPost={() =>
                            setIsGhostPost((prev) => !prev)
                        }
                    />
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default QuotePostModal;
