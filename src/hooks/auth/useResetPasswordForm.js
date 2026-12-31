import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "@/components/ui/toast";
import { resetPasswordSchema } from "@/schemas/authSchema";
import authService from "@/services/authService";

const INVALID_TOKEN_MESSAGE = "This link has expired or is invalid.";
const RESET_PASSWORD_FIELDS = new Set(["password", "password_confirmation"]);

export function useResetPasswordForm() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token")?.trim() || "";

    const [validation, setValidation] = useState({
        token: null,
        isValid: false,
        errorMessage: INVALID_TOKEN_MESSAGE,
    });

    useEffect(() => {
        if (!token) return;

        let isCancelled = false;

        authService
            .validateResetToken(token)
            .then((isValid) => {
                if (!isCancelled) {
                    setValidation({
                        token,
                        isValid,
                        errorMessage: INVALID_TOKEN_MESSAGE,
                    });
                }
            })
            .catch(() => {
                if (!isCancelled) {
                    setValidation({
                        token,
                        isValid: false,
                        errorMessage: INVALID_TOKEN_MESSAGE,
                    });
                }
            });

        return () => {
            isCancelled = true;
        };
    }, [token]);

    const tokenStatus = !token
        ? "invalid"
        : validation.token !== token
          ? "validating"
          : validation.isValid
            ? "valid"
            : "invalid";

    const invalidMessage =
        token && validation.token === token
            ? validation.errorMessage
            : INVALID_TOKEN_MESSAGE;

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting, isValid },
    } = useForm({
        resolver: yupResolver(resetPasswordSchema),
        mode: "onTouched",
        defaultValues: {
            password: "",
            password_confirmation: "",
        },
    });

    const onValid = async (formData) => {
        try {
            await authService.resetPassword({
                token,
                password: formData.password,
                password_confirmation: formData.password_confirmation,
            });

            navigate("/login", {
                replace: true,
                state: {
                    message: "Password reset successfully. Please log in.",
                },
            });
        } catch (err) {
            const serverErrors = err?.response?.data?.errors ?? err?.errors;

            if (serverErrors && typeof serverErrors === "object") {
                let mappedAnyField = false;

                Object.entries(serverErrors).forEach(([field, messages]) => {
                    const firstMessage = Array.isArray(messages)
                        ? messages[0]
                        : messages;

                    if (firstMessage && RESET_PASSWORD_FIELDS.has(field)) {
                        setError(field, {
                            type: "server",
                            message: String(firstMessage),
                        });
                        mappedAnyField = true;
                    }
                });

                if (mappedAnyField) return;
            }

            const errorMessage =
                err?.response?.data?.message ||
                err?.message ||
                "Failed to reset password";

            const tokenError = Array.isArray(serverErrors?.token)
                ? serverErrors.token[0]
                : serverErrors?.token;

            if (
                tokenError ||
                String(errorMessage).toLowerCase().includes("token")
            ) {
                setValidation({
                    token,
                    isValid: false,
                    errorMessage: String(tokenError || errorMessage),
                });
                return;
            }

            toast.error(errorMessage);
        }
    };

    const onSubmit = (e) => handleSubmit(onValid)(e);
    const isFormReady =
        isValid && !errors.password && !errors.password_confirmation;

    return {
        tokenStatus,
        invalidMessage,
        register,
        errors,
        isSubmitting,
        isFormReady,
        onSubmit,
    };
}

export default useResetPasswordForm;
