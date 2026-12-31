import { useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { Popover, PopoverContent } from "@/components/ui/popover";
import { useTopicSearch } from "@/hooks/post";

function TopicPickerInput({
    value,
    onChange,
    disabled = false,
    onPopoverOpenChange,
}) {
    const inputRef = useRef(null);
    const [open, setOpen] = useState(false);

    const { results, isSearching, search, clear } = useTopicSearch();
    const trimmed = String(value ?? "").trim();

    const setPopoverOpen = (nextOpen) => {
        setOpen(nextOpen);
        onPopoverOpenChange?.(nextOpen);
    };

    const handleInputChange = (e) => {
        const nextValue = e.target.value;
        onChange?.(nextValue);

        if (nextValue.trim()) {
            search(nextValue);
            setPopoverOpen(true);
        } else {
            clear();
            setPopoverOpen(false);
        }
    };

    const handleFocus = () => {
        if (trimmed) {
            search(trimmed);
            setPopoverOpen(true);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Escape" && open) {
            e.preventDefault();
            e.stopPropagation();
            setPopoverOpen(false);
        }
    };

    const handleSelectTopic = (topicName) => {
        onChange?.(topicName);
        clear();
        setPopoverOpen(false);
    };

    const hasExactMatch = results.some(
        (item) => item.name?.toLowerCase() === trimmed.toLowerCase()
    );

    const isOpen = open && Boolean(trimmed) && !disabled;

    return (
        <Popover
            open={isOpen}
            onOpenChange={(nextOpen) => {
                if (!nextOpen) {
                    setPopoverOpen(false);
                }
            }}
        >
            <input
                ref={inputRef}
                type="text"
                value={value}
                disabled={disabled}
                onChange={handleInputChange}
                onFocus={handleFocus}
                onKeyDown={handleKeyDown}
                placeholder="Community or topic"
                aria-label="Community or topic"
                autoComplete="off"
                className="flex-1 min-w-0 bg-transparent text-[15px] text-foreground placeholder:text-muted-foreground/70 outline-none disabled:opacity-50"
            />

            <PopoverContent
                anchor={inputRef}
                side="bottom"
                align="start"
                sideOffset={8}
                positionMethod="fixed"
                initialFocus={false}
                finalFocus={false}
                className="w-64 max-h-60 overflow-y-auto p-1.5 rounded-2xl"
            >
                {isSearching ? (
                    <div className="py-4 px-3 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                        <FontAwesomeIcon
                            icon={faSpinner}
                            className="animate-spin text-sm"
                        />
                        <span>Searching topics...</span>
                    </div>
                ) : (
                    <div className="flex flex-col gap-0.5">
                        {results.map((item) => (
                            <button
                                key={item.id ?? item.slug ?? item.name}
                                type="button"
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => handleSelectTopic(item.name)}
                                className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left hover:bg-accent transition-colors cursor-pointer"
                            >
                                <span className="text-sm font-medium text-foreground truncate">
                                    {item.name}
                                </span>
                                {item.posts_count !== undefined &&
                                    item.posts_count !== null && (
                                        <span className="text-xs text-muted-foreground shrink-0">
                                            {item.posts_count}{" "}
                                            {item.posts_count === 1
                                                ? "post"
                                                : "posts"}
                                        </span>
                                    )}
                            </button>
                        ))}

                        {!hasExactMatch && trimmed && (
                            <button
                                type="button"
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => handleSelectTopic(trimmed)}
                                className="w-full px-3 py-2 rounded-xl text-left text-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-colors cursor-pointer truncate"
                            >
                                Tag &ldquo;{trimmed}&rdquo;
                            </button>
                        )}
                    </div>
                )}
            </PopoverContent>
        </Popover>
    );
}

export default TopicPickerInput;
