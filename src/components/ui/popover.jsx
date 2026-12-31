import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { cn } from "cn";

function Popover({ ...props }) {
    return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

function PopoverTrigger({ ...props }) {
    return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

function PopoverContent({
    className,
    side = "right",
    align = "end",
    sideOffset = 12,
    positionMethod = "absolute",
    anchor,
    children,
    ...props
}) {
    return (
        <PopoverPrimitive.Portal>
            <PopoverPrimitive.Positioner
                side={side}
                align={align}
                sideOffset={sideOffset}
                positionMethod={positionMethod}
                anchor={anchor}
                className="z-60 outline-none"
            >
                <PopoverPrimitive.Popup
                    data-slot="popover-content"
                    className={cn(
                        "bg-popover text-popover-foreground border border-border rounded-2xl shadow-lg outline-none origin-(--transform-origin) transition-[scale,translate,opacity] duration-250 ease-out data-starting-style:scale-95 data-starting-style:-translate-y-1.5 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:-translate-y-1 data-ending-style:opacity-0",
                        className
                    )}
                    {...props}
                >
                    {children}
                </PopoverPrimitive.Popup>
            </PopoverPrimitive.Positioner>
        </PopoverPrimitive.Portal>
    );
}

export { Popover, PopoverTrigger, PopoverContent };
