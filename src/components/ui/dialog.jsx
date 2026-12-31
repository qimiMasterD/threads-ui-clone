import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "@/lib/utils";

function Dialog({ ...props }) {
    return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

function DialogTrigger({ ...props }) {
    return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogClose({ ...props }) {
    return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogTitle({ className, ...props }) {
    return (
        <DialogPrimitive.Title
            data-slot="dialog-title"
            className={cn("text-base font-bold text-foreground", className)}
            {...props}
        />
    );
}

function DialogDescription({ className, ...props }) {
    return (
        <DialogPrimitive.Description
            data-slot="dialog-description"
            className={cn("text-sm text-muted-foreground", className)}
            {...props}
        />
    );
}

function DialogContent({ className, children, ...props }) {
    return (
        <DialogPrimitive.Portal>
            <DialogPrimitive.Backdrop
                data-slot="dialog-backdrop"
                className="fixed inset-0 z-50 bg-black/55 transition-opacity duration-200 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0"
            />
            <DialogPrimitive.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-4 outline-none">
                <DialogPrimitive.Popup
                    data-slot="dialog-content"
                    className={cn(
                        "w-full max-w-155 max-h-[85vh] flex flex-col rounded-2xl border border-border bg-card text-card-foreground shadow-2xl outline-none overflow-hidden",
                        "transition-[scale,translate,opacity] duration-200 ease-out",
                        "data-starting-style:scale-95 data-starting-style:translate-y-2 data-starting-style:opacity-0",
                        "data-ending-style:scale-95 data-ending-style:translate-y-1 data-ending-style:opacity-0",
                        className
                    )}
                    {...props}
                >
                    {children}
                </DialogPrimitive.Popup>
            </DialogPrimitive.Viewport>
        </DialogPrimitive.Portal>
    );
}

export {
    Dialog,
    DialogTrigger,
    DialogClose,
    DialogContent,
    DialogTitle,
    DialogDescription,
};
