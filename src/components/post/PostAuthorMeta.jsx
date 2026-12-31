import { ChevronRight } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { cn } from "@/lib/utils";

function PostAuthorMeta({
    username,
    isVerified = false,
    topicName = null,
    createdAt = "",
    isAuthor = false,
    compact = false,
    className,
}) {
    const labelClass = compact ? "text-sm" : "text-[15px]";

    return (
        <div className={cn("flex items-center gap-1.5 min-w-0", className)}>
            <span
                className={cn(
                    "font-semibold text-foreground truncate",
                    labelClass
                )}
            >
                {username}
            </span>

            {isVerified && (
                <FontAwesomeIcon
                    icon={faCircleCheck}
                    className="text-sky-500 text-xs shrink-0"
                />
            )}

            {topicName && (
                <>
                    <ChevronRight
                        aria-hidden="true"
                        className="size-3.5 text-muted-foreground/80 shrink-0"
                    />
                    <span
                        className={cn(
                            "font-semibold text-foreground truncate",
                            labelClass
                        )}
                    >
                        {topicName}
                    </span>
                </>
            )}

            {createdAt && (
                <span className="text-sm text-muted-foreground shrink-0">
                    {createdAt}
                </span>
            )}

            {isAuthor && (
                <span className="text-sm text-muted-foreground shrink-0">
                    · Author
                </span>
            )}
        </div>
    );
}

export default PostAuthorMeta;
