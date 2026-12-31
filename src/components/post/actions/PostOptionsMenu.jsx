import { Fragment, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEllipsis } from "@fortawesome/free-solid-svg-icons";
import CopyLinkButton from "@/components/CopyLinkButton";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import {
    OTHER_POST_OPTION_GROUPS,
    OWN_POST_OPTION_GROUPS,
} from "@/constants/post";
import { cn } from "@/lib/utils";

function PostOptionsMenu({
    isOwnPost = false,
    saved = false,
    restricted = false,
    postUrl = "",
    onSelectAction,
    className,
    ...props
}) {
    const [open, setOpen] = useState(false);

    const groups = isOwnPost
        ? OWN_POST_OPTION_GROUPS
        : OTHER_POST_OPTION_GROUPS;

    const handleSelect = (actionId) => {
        setOpen(false);
        onSelectAction?.(actionId);
    };

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
                type="button"
                aria-label="More options"
                title="More"
                className={cn(
                    "size-7 rounded-full flex items-center justify-center transition-colors cursor-pointer",
                    open
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted",
                    className
                )}
                {...props}
            >
                <FontAwesomeIcon icon={faEllipsis} className="text-sm" />
            </PopoverTrigger>

            <PopoverContent
                side="bottom"
                align="end"
                sideOffset={6}
                className="w-60 p-1.5 rounded-2xl"
            >
                <div className="flex flex-col">
                    {groups.map((group, groupIndex) => (
                        <Fragment key={group[0].id}>
                            {groupIndex > 0 && (
                                <div className="my-1 border-t border-border" />
                            )}

                            {group.map((item) => {
                                const Icon = item.icon;
                                const isRestrictedItem =
                                    item.id === "restrict" && restricted;
                                const label =
                                    item.id === "save" && saved
                                        ? item.activeLabel
                                        : isRestrictedItem
                                          ? item.activeLabel
                                          : item.label;
                                const buttonClass = cn(
                                    "w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-[15px] font-medium transition-colors text-left",
                                    isRestrictedItem
                                        ? "text-muted-foreground opacity-60 cursor-default"
                                        : item.destructive
                                          ? "text-destructive hover:bg-destructive/10 cursor-pointer"
                                          : "text-foreground hover:bg-accent cursor-pointer"
                                );

                                if (item.id === "copy_link" && postUrl) {
                                    return (
                                        <CopyLinkButton
                                            key={item.id}
                                            url={postUrl}
                                            onCopied={() =>
                                                handleSelect("copy_link")
                                            }
                                            className={buttonClass}
                                        >
                                            <span className="truncate">
                                                {label}
                                            </span>
                                            <Icon
                                                className={cn(
                                                    "size-4.5 shrink-0",
                                                    item.iconClass
                                                )}
                                            />
                                        </CopyLinkButton>
                                    );
                                }

                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        disabled={isRestrictedItem}
                                        onClick={() => handleSelect(item.id)}
                                        className={buttonClass}
                                    >
                                        <span className="truncate">
                                            {label}
                                        </span>
                                        <Icon
                                            className={cn(
                                                "size-4.5 shrink-0",
                                                item.iconClass
                                            )}
                                        />
                                    </button>
                                );
                            })}
                        </Fragment>
                    ))}
                </div>
            </PopoverContent>
        </Popover>
    );
}

export default PostOptionsMenu;
