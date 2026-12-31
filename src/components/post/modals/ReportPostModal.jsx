import { useId } from "react";
import { ChevronDown } from "lucide-react";
import ConfirmDialog from "@/components/ConfirmDialog";
import { REPORT_REASONS } from "@/constants/post";
import { useReportPost } from "@/hooks/post";
import { cn } from "@/lib/utils";

function ReportPostModal({ open, onOpenChange, postId }) {
    const reasonId = useId();
    const descriptionId = useId();

    const { register, errors, isReporting, submitReport, cancelReport } =
        useReportPost({
            postId,
            onReported: () => onOpenChange?.(false),
        });

    return (
        <ConfirmDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Report post"
            description="Let us know why you're reporting this post."
            confirmLabel="Report"
            cancelLabel="Cancel"
            destructive
            isLoading={isReporting}
            onConfirm={submitReport}
            onCancel={cancelReport}
            className="max-w-md"
        >
            <div className="mt-3 w-full text-left flex flex-col gap-3">
                {/* Reason Select Field */}
                <div className="w-full">
                    <label
                        htmlFor={reasonId}
                        className="block mb-1.5 text-xs font-medium text-muted-foreground"
                    >
                        Reason
                    </label>
                    <div className="relative">
                        <select
                            id={reasonId}
                            disabled={isReporting}
                            aria-invalid={Boolean(errors.reason)}
                            className={cn(
                                "w-full h-11 pl-3.5 pr-9 rounded-xl border border-border bg-background text-sm text-foreground appearance-none outline-none transition-colors cursor-pointer",
                                "focus-visible:border-foreground/50",
                                "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive",
                                "disabled:pointer-events-none disabled:opacity-50"
                            )}
                            {...register("reason")}
                        >
                            <option value="">Select a reason</option>
                            {REPORT_REASONS.map((item) => (
                                <option key={item.value} value={item.value}>
                                    {item.label}
                                </option>
                            ))}
                        </select>
                        <ChevronDown
                            aria-hidden="true"
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"
                        />
                    </div>
                    {errors.reason?.message && (
                        <p
                            aria-live="polite"
                            className="mt-1 px-1 text-xs font-medium text-destructive"
                        >
                            {errors.reason.message}
                        </p>
                    )}
                </div>

                {/* Description Textarea Field (Optional, max 1000 chars) */}
                <div className="w-full">
                    <label
                        htmlFor={descriptionId}
                        className="block mb-1.5 text-xs font-medium text-muted-foreground"
                    >
                        Description{" "}
                        <span className="font-normal opacity-75">
                            (optional)
                        </span>
                    </label>
                    <textarea
                        id={descriptionId}
                        rows={3}
                        disabled={isReporting}
                        aria-invalid={Boolean(errors.description)}
                        placeholder="Add more details..."
                        className={cn(
                            "w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground/70 resize-none outline-none transition-colors",
                            "focus-visible:border-foreground/50",
                            "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive",
                            "disabled:pointer-events-none disabled:opacity-50"
                        )}
                        {...register("description")}
                    />
                    {errors.description?.message && (
                        <p
                            aria-live="polite"
                            className="mt-1 px-1 text-xs font-medium text-destructive"
                        >
                            {errors.description.message}
                        </p>
                    )}
                </div>
            </div>
        </ConfirmDialog>
    );
}

export default ReportPostModal;
