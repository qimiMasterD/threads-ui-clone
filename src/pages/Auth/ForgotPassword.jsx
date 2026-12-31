import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/ui/floating-input";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import { forgotPasswordSchema } from "@/schemas/authSchema";
import authService from "@/services/authService";

function ForgotPassword() {
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting, isValid },
    } = useForm({
        resolver: yupResolver(forgotPasswordSchema),
        mode: "onTouched",
        defaultValues: {
            email: "",
        },
    });

    const onValid = async (formData) => {
        try {
            await authService.forgotPassword(formData);
            toast.info("A password reset link has been sent to your email.", {
                timeout: 5000,
            });
        } catch (err) {
            const serverErrors = err?.response?.data?.errors ?? err?.errors;
            const emailError = Array.isArray(serverErrors?.email)
                ? serverErrors.email[0]
                : serverErrors?.email;

            if (emailError) {
                setError("email", {
                    type: "server",
                    message: String(emailError),
                });
                return;
            }

            toast.error(
                err?.response?.data?.message ||
                    err?.message ||
                    "Failed to send password reset link"
            );
        }
    };

    const isFormReady = isValid && !errors.email;

    return (
        <div className="w-full flex flex-col items-center">
            {/* Heading */}
            <h1 className="text-base font-bold text-center text-foreground mb-2 leading-snug">
                Forgot password?
            </h1>

            {/* Description */}
            <p className="text-sm text-center text-muted-foreground mb-5 leading-relaxed">
                Enter your email to receive a password reset link
            </p>

            {/* Forgot Password Form */}
            <form
                noValidate
                onSubmit={handleSubmit(onValid)}
                className="w-full flex flex-col gap-1.5"
            >
                <FloatingInput
                    type="email"
                    autoComplete="email"
                    label="Email"
                    disabled={isSubmitting}
                    reserveErrorSpace
                    error={errors.email?.message}
                    {...register("email")}
                />

                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className={cn(
                        "mt-1 w-full h-14 rounded-2xl text-[15px] font-semibold bg-primary text-primary-foreground hover:bg-primary/90",
                        !isFormReady && "text-primary-foreground/50"
                    )}
                >
                    {isSubmitting ? (
                        <FontAwesomeIcon
                            icon={faSpinner}
                            className="animate-spin text-base"
                        />
                    ) : (
                        "Reset password"
                    )}
                </Button>
            </form>

            {/* Back to Login Link */}
            <Link
                to="/login"
                className="mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
                Back to log in
            </Link>
        </div>
    );
}

export default ForgotPassword;
