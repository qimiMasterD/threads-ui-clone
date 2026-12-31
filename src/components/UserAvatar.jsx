import { useState } from "react";
import { Plus } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { cn } from "@/lib/utils";

function UserAvatar({
    src,
    alt = "User avatar",
    showFollowBadge = false,
    className,
}) {
    const [failedSrc, setFailedSrc] = useState(null);
    const hasValidImage = Boolean(src) && failedSrc !== src;

    return (
        <div className={cn("relative size-9 shrink-0", className)}>
            {hasValidImage ? (
                <img
                    src={src}
                    alt={alt}
                    onError={() => setFailedSrc(src)}
                    className="size-full rounded-full object-cover bg-muted border border-border/50"
                />
            ) : (
                <div
                    aria-label={alt}
                    className="size-full rounded-full bg-muted text-muted-foreground border border-border/60 flex items-center justify-center"
                >
                    <FontAwesomeIcon
                        icon={faUser}
                        className="block size-1/2"
                    />
                </div>
            )}

            {showFollowBadge && (
                <span
                    title="Follow"
                    className="absolute -bottom-0.5 -right-0.5 size-4 rounded-full bg-foreground text-background ring-2 ring-card flex items-center justify-center"
                >
                    <Plus className="block size-2.5 stroke-3 translate-x-px" />
                </span>
            )}
        </div>
    );
}

export default UserAvatar;
