import { cn } from "@/lib/utils";

function ThreadComposerToolbar({
    tools,
    onToolClick,
    disabled = false,
    disabledToolIds = {},
    toolTitles = {},
    className,
    ...props
}) {
    return (
        <div
            className={cn(
                "mt-2 -ml-1.5 flex items-center flex-wrap gap-1",
                className
            )}
            {...props}
        >
            {tools.map((tool) => {
                const Icon = tool.icon;
                const isToolDisabled =
                    disabled || Boolean(disabledToolIds[tool.id]);
                const title = toolTitles[tool.id] || tool.label;

                return (
                    <button
                        key={tool.id}
                        type="button"
                        disabled={isToolDisabled}
                        onClick={() => onToolClick?.(tool.id)}
                        aria-label={title}
                        title={title}
                        className="p-1.5 rounded-full text-muted-foreground/80 hover:text-foreground hover:bg-muted transition-colors cursor-pointer flex items-center justify-center disabled:opacity-40 disabled:pointer-events-none"
                    >
                        {tool.isGifBadge ? (
                            <span className="px-1 py-0.5 rounded border border-current text-[10px] font-bold leading-none tracking-tight">
                                GIF
                            </span>
                        ) : (
                            <Icon className="size-4.5" />
                        )}
                    </button>
                );
            })}
        </div>
    );
}

export default ThreadComposerToolbar;
