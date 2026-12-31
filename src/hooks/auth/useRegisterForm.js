import { useCallback, useRef } from "react";
import { useForm } from "react-hook-form";
import { toast } from "@/components/ui/toast";
import { useDebouncedCallback } from "@/hooks/useDebouncedCallback";
import { registerSchema, resolveRegisterForm } from "@/schemas/authSchema";
import authService from "@/services/authService";

const REGISTER_FIELDS = new Set([
    "username",
    "email",
    "password",
    "password_confirmation",
]);

export function useRegisterForm() {
    const takenValuesRef = useRef({
        username: new Set(),
        email: new Set(),
    });

    const resolver = useCallback(
        (values, context, options) =>
            resolveRegisterForm(
                values,
                context,
                options,
                takenValuesRef.current
            ),
        []
    );

    const {
        register,
        handleSubmit,
        setError,
        getValues,
        trigger,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver,
        mode: "onTouched",
        defaultValues: {
            username: "",
            email: "",
            password: "",
            password_confirmation: "",
        },
    });

    const checkAvailability = useCallback(
        async (field, rawValue) => {
            const value = String(rawValue ?? "").trim();
            if (!value) return;

            // Only hit the backend if local Yup format rules pass first
            try {
                await registerSchema.validateAt(field, { [field]: value });
            } catch {
                trigger(field);
                return;
            }

            try {
                const isAvailable =
                    field === "username"
                        ? await authService.validateUsername(value)
                        : await authService.validateEmail(value);

                // Ignore stale responses if the user kept typing
                if (String(getValues(field) ?? "").trim() !== value) {
                    return;
                }

                if (!isAvailable) {
                    takenValuesRef.current[field].add(value);
                } else {
                    takenValuesRef.current[field].delete(value);
                }

                // Re-run resolveRegisterForm so it renders or clears the error from takenValuesRef
                trigger(field);
            } catch {
                // Ignore transient availability check errors; submit still validates
            }
        },
        [getValues, trigger]
    );

    const debouncedCheckUsername = useDebouncedCallback(
        (value) => checkAvailability("username", value),
        600
    );

    const debouncedCheckEmail = useDebouncedCallback(
        (value) => checkAvailability("email", value),
        600
    );

    const onValid = async (formData) => {
        debouncedCheckUsername.cancel();
        debouncedCheckEmail.cancel();

        try {
            await authService.register(formData);
            reset();
            toast.info(
                "We have sent a verification link to your email. Please check your email to verify your account.",
                { timeout: 6000 }
            );
        } catch (err) {
            const serverErrors = err?.response?.data?.errors ?? err?.errors;

            if (serverErrors && typeof serverErrors === "object") {
                let mappedAnyField = false;

                Object.entries(serverErrors).forEach(([field, messages]) => {
                    const firstMessage = Array.isArray(messages)
                        ? messages[0]
                        : messages;

                    if (firstMessage && REGISTER_FIELDS.has(field)) {
                        if (
                            (field === "username" || field === "email") &&
                            String(firstMessage).toLowerCase().includes("taken")
                        ) {
                            const currentVal = String(
                                getValues(field) ?? ""
                            ).trim();
                            if (currentVal) {
                                takenValuesRef.current[field].add(currentVal);
                            }
                        }

                        setError(field, {
                            type: "server",
                            message: String(firstMessage),
                        });
                        mappedAnyField = true;
                    }
                });

                if (mappedAnyField) return;
            }

            toast.error(
                err?.response?.data?.message ||
                    err?.message ||
                    "Registration failed"
            );
        }
    };

    const onSubmit = (e) => handleSubmit(onValid)(e);

    return {
        register,
        errors,
        isSubmitting,
        onSubmit,
        onUsernameChange: (e) => debouncedCheckUsername(e.target.value),
        onEmailChange: (e) => debouncedCheckEmail(e.target.value),
    };
}

export default useRegisterForm;
