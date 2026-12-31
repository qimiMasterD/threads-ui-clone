import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faCircleCheck,
    faCircleExclamation,
    faCircleInfo,
    faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { cn } from "@/lib/utils";

const DEFAULT_TIMEOUT_MS = 3500;

export const toastManager = ToastPrimitive.createToastManager();

export const toast = {
    error: (message, options = {}) =>
        toastManager.add({
            title: message,
            type: "error",
            timeout: DEFAULT_TIMEOUT_MS,
            ...options,
        }),
    success: (message, options = {}) =>
        toastManager.add({
            title: message,
            type: "success",
            timeout: DEFAULT_TIMEOUT_MS,
            ...options,
        }),
    info: (message, options = {}) =>
        toastManager.add({
            title: message,
            type: "info",
            timeout: DEFAULT_TIMEOUT_MS,
            ...options,
        }),
    dismiss: (toastId) => toastManager.close(toastId),
};

const TYPE_STYLES = {
    error: {
        container: "border-destructive/40 bg-popover text-popover-foreground",
        icon: faCircleExclamation,
        iconClass: "text-destructive",
    },
    success: {
        container: "border-border bg-popover text-popover-foreground",
        icon: faCircleCheck,
        iconClass: "text-emerald-500",
    },
    info: {
        container:
            "border-blue-200 bg-blue-50 text-blue-900 dark:border-blue-900/70 dark:bg-blue-950/90 dark:text-blue-100",
        icon: faCircleInfo,
        iconClass: "text-blue-600 dark:text-blue-400",
    },
};

function ToastList() {
    const { toasts } = ToastPrimitive.useToastManager();

    return (
        <ToastPrimitive.Portal>
            <ToastPrimitive.Viewport
                data-slot="toast-viewport"
                className="fixed bottom-4 inset-x-4 md:inset-x-auto md:bottom-6 md:left-6 z-100 flex flex-col gap-2.5 outline-none pointer-events-none"
            >
                {toasts.map((item) => {
                    const variant = TYPE_STYLES[item.type] || TYPE_STYLES.info;

                    return (
                        <ToastPrimitive.Root
                            key={item.id}
                            toast={item}
                            swipeDirection={["left", "down"]}
                            data-slot="toast"
                            className={cn(
                                "pointer-events-auto w-full md:w-auto md:min-w-100 md:max-w-120 rounded-2xl border px-4 py-3.5 shadow-lg flex items-center justify-between gap-3 select-none",
                                "translate-x-(--toast-swipe-movement-x,0px) translate-y-(--toast-swipe-movement-y,0px)",
                                "transition-[transform,opacity] duration-200 ease-out",
                                "data-starting-style:translate-y-3 data-starting-style:opacity-0",
                                "data-ending-style:-translate-x-3 data-ending-style:opacity-0",
                                "data-limited:opacity-0",
                                variant.container
                            )}
                        >
                            <ToastPrimitive.Content className="flex items-center gap-3 min-w-0 flex-1">
                                <FontAwesomeIcon
                                    icon={variant.icon}
                                    className={cn(
                                        "text-base shrink-0",
                                        variant.iconClass
                                    )}
                                />

                                <div className="min-w-0 flex-1">
                                    {item.title && (
                                        <ToastPrimitive.Title className="text-sm font-medium leading-snug">
                                            {item.title}
                                        </ToastPrimitive.Title>
                                    )}
                                    {item.description && (
                                        <ToastPrimitive.Description className="mt-0.5 text-xs text-muted-foreground leading-snug">
                                            {item.description}
                                        </ToastPrimitive.Description>
                                    )}
                                </div>
                            </ToastPrimitive.Content>

                            <ToastPrimitive.Close
                                aria-label="Close notification"
                                className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer shrink-0"
                            >
                                <FontAwesomeIcon
                                    icon={faXmark}
                                    className="text-xs"
                                />
                            </ToastPrimitive.Close>
                        </ToastPrimitive.Root>
                    );
                })}
            </ToastPrimitive.Viewport>
        </ToastPrimitive.Portal>
    );
}

export function Toaster({ children }) {
    return (
        <ToastPrimitive.Provider
            toastManager={toastManager}
            timeout={DEFAULT_TIMEOUT_MS}
            limit={5}
        >
            {children}
            <ToastList />
        </ToastPrimitive.Provider>
    );
}

export const useToastManager = ToastPrimitive.useToastManager;
