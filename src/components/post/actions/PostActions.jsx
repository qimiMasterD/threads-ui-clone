import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faBookmark as faBookmarkSolid,
    faHeart as faHeartSolid,
} from "@fortawesome/free-solid-svg-icons";
import {
    faBookmark as faBookmarkRegular,
    faComment,
    faHeart as faHeartRegular,
    faPaperPlane,
} from "@fortawesome/free-regular-svg-icons";
import { formatCount } from "@/utils/formatters";
import RepostMenu from "./RepostMenu";

function PostActionButton({
    icon,
    count,
    onClick,
    active = false,
    activeClass = "text-destructive",
    label,
}) {
    const numericCount = Number(count);
    const shouldShowCount =
        count !== undefined &&
        count !== null &&
        !Number.isNaN(numericCount) &&
        numericCount > 0;

    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={label}
            title={label}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs transition-colors cursor-pointer hover:bg-muted ${
                active
                    ? activeClass
                    : "text-muted-foreground hover:text-foreground"
            }`}
        >
            <FontAwesomeIcon icon={icon} className="text-[17px]" />
            {shouldShowCount && <span>{formatCount(numericCount)}</span>}
        </button>
    );
}

function PostActions({
    likesCount,
    repliesCount,
    repostsCount,
    sharesCount,
    liked,
    reposted,
    saved,
    onToggleLike,
    onReply,
    onToggleRepost,
    onQuote,
    onShare,
    onToggleSave,
    showBookmark = false,
}) {
    return (
        <div className="mt-2 -ml-2.5 flex items-center gap-1">
            <PostActionButton
                icon={liked ? faHeartSolid : faHeartRegular}
                count={likesCount}
                active={liked}
                onClick={onToggleLike}
                label={liked ? "Unlike" : "Like"}
            />
            <PostActionButton
                icon={faComment}
                count={repliesCount}
                onClick={onReply}
                label="Reply"
            />
            <RepostMenu
                repostsCount={repostsCount}
                reposted={reposted}
                onToggleRepost={onToggleRepost}
                onQuote={onQuote}
            />
            <PostActionButton
                icon={faPaperPlane}
                count={sharesCount}
                onClick={onShare}
                label="Share"
            />
            {showBookmark && (
                <PostActionButton
                    icon={saved ? faBookmarkSolid : faBookmarkRegular}
                    active={saved}
                    activeClass="text-foreground"
                    onClick={onToggleSave}
                    label={saved ? "Unsave" : "Save"}
                />
            )}
        </div>
    );
}

export default PostActions;
