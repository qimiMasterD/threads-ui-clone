import { useState } from "react";
import { Check, SlidersHorizontal } from "lucide-react";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { REPLY_PERMISSION_OPTIONS } from "@/constants/post";
import { cn } from "@/lib/utils";

function ReplyPermissionMenu({
    value,
    onChange,
    disabled = false,
    onPopoverOpenChange,
}) {
    const [open, setOpen] = useState(false);

    const handleOpenChange = (nextOpen) => {
        setOpen(nextOpen);
        onPopoverOpenChange?.(nextOpen);
    };

    const handleSelect = (permissionValue) => {
        onChange?.(permissionValue);
        handleOpenChange(false);
    };

    return (
        <Popover open={open} onOpenChange={handleOpenChange}>
            <PopoverTrigger
                type="button"
                disabled={disabled}
                className={cn(
                    "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer disabled:opacity-50 disabled:pointer-events-none",
                    open && "text-foreground"
                )}
            >
                <SlidersHorizontal className="size-4 shrink-0" />
                <span>Post options</span>
            </PopoverTrigger>

            <PopoverContent
                side="top"
                align="start"
                sideOffset={8}
                positionMethod="fixed"
                className="w-64 p-1.5 rounded-2xl"
            >
                <div className="px-3.5 py-2 text-xs font-medium text-muted-foreground">
                    Who can reply and quote
                </div>

                <div className="flex flex-col gap-0.5">
                    {REPLY_PERMISSION_OPTIONS.map((option) => {
                        const isSelected = option.value === value;
                        return (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() => handleSelect(option.value)}
                                className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-foreground hover:bg-accent transition-colors cursor-pointer text-left"
                            >
                                <span>{option.label}</span>
                                {isSelected && (
                                    <Check className="size-4 shrink-0" />
                                )}
                            </button>
                        );
                    })}
                </div>
            </PopoverContent>
        </Popover>
    );
}

export default ReplyPermissionMenu;
