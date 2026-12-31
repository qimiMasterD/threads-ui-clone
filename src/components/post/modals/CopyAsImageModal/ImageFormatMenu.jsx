import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { COPY_IMAGE_FORMATS } from "@/constants/post";
import { cn } from "@/lib/utils";

function ImageFormatMenu({ value, onChange, disabled = false }) {
    const [open, setOpen] = useState(false);

    const activeFormat =
        COPY_IMAGE_FORMATS.find((item) => item.id === value) ||
        COPY_IMAGE_FORMATS[0];

    const handleSelect = (formatId) => {
        onChange?.(formatId);
        setOpen(false);
    };

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
                type="button"
                disabled={disabled}
                className={cn(
                    "h-9.5 px-3.5 rounded-xl border border-border bg-card text-sm font-semibold text-foreground hover:bg-muted transition-colors inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50",
                    open && "bg-muted"
                )}
            >
                <span>{activeFormat.label}</span>
                <ChevronDown className="size-4 text-muted-foreground" />
            </PopoverTrigger>

            <PopoverContent
                side="bottom"
                align="center"
                sideOffset={8}
                className="w-52 p-1.5 rounded-2xl"
            >
                <div className="flex flex-col gap-0.5">
                    {COPY_IMAGE_FORMATS.map((item) => {
                        const isSelected = item.id === activeFormat.id;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => handleSelect(item.id)}
                                className={cn(
                                    "w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-foreground transition-colors cursor-pointer text-left",
                                    isSelected
                                        ? "ring-2 ring-inset ring-blue-500 bg-accent/50"
                                        : "hover:bg-accent"
                                )}
                            >
                                <span>{item.label}</span>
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

export default ImageFormatMenu;
