import { useId } from "react";
import { cn } from "@/lib/utils";

function FloatingInput({
    label,
    error,
    reserveErrorSpace = false,
    "aria-invalid": ariaInvalid,
    className,
    id,
    type = "text",
    ...props
}) {
    const generatedId = useId();
    const inputId = id || generatedId;

    return (
        <div className="w-full">
            <div className="relative">
                <input
                    id={inputId}
                    type={type}
                    placeholder=" "
                    aria-invalid={ariaInvalid ?? Boolean(error)}
                    data-slot="floating-input"
                    className={cn(
                        "peer w-full h-15 px-4 pt-5 pb-1.5 rounded-2xl bg-card text-[15px] text-foreground border border-border transition-colors outline-none",
                        "focus-visible:border-foreground/50",
                        "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive",
                        "disabled:pointer-events-none disabled:opacity-50",
                        className
                    )}
                    {...props}
                />

                <label
                    htmlFor={inputId}
                    className={cn(
                        "pointer-events-none select-none absolute left-4 top-2.5 translate-y-0 text-xs text-muted-foreground transition-all duration-150",
                        "peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-[15px]",
                        "peer-focus:top-2.5 peer-focus:translate-y-0 peer-focus:text-xs"
                    )}
                >
                    {label}
                </label>
            </div>

            {(reserveErrorSpace || error) && (
                <p
                    aria-live="polite"
                    className="mt-1 h-4 px-1 text-xs leading-4 font-medium text-destructive truncate"
                >
                    {error || ""}
                </p>
            )}
        </div>
    );
}

export { FloatingInput };
