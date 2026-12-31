import { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "@/components/ui/toast";
import { reportPostSchema } from "@/schemas/postSchema";
import postService from "@/services/postService";
import { extractErrorMessage, isCanceledError } from "@/utils/error";

const REPORT_TOAST_TIMEOUT_MS = 2500;
const REPORT_FIELDS = new Set(["reason", "description"]);

export function useReportPost({ postId, onReported } = {}) {
    const [isReporting, setIsReporting] = useState(false);
    const abortControllerRef = useRef(null);

    const {
        register,
        handleSubmit,
        setError,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(reportPostSchema),
        mode: "onTouched",
        defaultValues: {
            reason: "",
            description: "",
        },
    });

    const cancelReport = useCallback(() => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
            abortControllerRef.current = null;
        }
        reset();
    }, [reset]);

    useEffect(() => {
        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
                abortControllerRef.current = null;
            }
        };
    }, []);

    const onValid = useCallback(
        async (formData) => {
            if (abortControllerRef.current || !postId) return;

            const controller = new AbortController();
            abortControllerRef.current = controller;
            setIsReporting(true);

            try {
                await postService.reportPost(
                    postId,
                    {
                        reason: formData.reason,
                        description: formData.description?.trim() || "",
                    },
                    { signal: controller.signal }
                );

                if (controller.signal.aborted) return;

                reset();
                toast.success("Post reported", {
                    timeout: REPORT_TOAST_TIMEOUT_MS,
                });
                onReported?.();
            } catch (err) {
                if (isCanceledError(err, controller.signal)) return;

                const serverErrors =
                    err?.response?.data?.errors ?? err?.errors;

                if (serverErrors && typeof serverErrors === "object") {
                    let mappedAnyField = false;

                    Object.entries(serverErrors).forEach(
                        ([field, messages]) => {
                            const firstMessage = Array.isArray(messages)
                                ? messages[0]
                                : messages;

                            if (firstMessage && REPORT_FIELDS.has(field)) {
                                setError(field, {
                                    type: "server",
                                    message: String(firstMessage),
                                });
                                mappedAnyField = true;
                            }
                        }
                    );

                    if (mappedAnyField) return;
                }

                toast.error(
                    extractErrorMessage(err, "Failed to report post")
                );
            } finally {
                if (abortControllerRef.current === controller) {
                    abortControllerRef.current = null;
                }
                setIsReporting(false);
            }
        },
        [postId, reset, setError, onReported]
    );

    const submitReport = useCallback(() => {
        handleSubmit(onValid)();
    }, [handleSubmit, onValid]);

    return {
        register,
        errors,
        isReporting,
        submitReport,
        cancelReport,
    };
}

export default useReportPost;
