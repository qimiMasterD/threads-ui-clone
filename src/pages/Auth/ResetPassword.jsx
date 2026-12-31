import { Link } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/ui/floating-input";
import { useResetPasswordForm } from "@/hooks/auth";
import { cn } from "@/lib/utils";

function ResetPassword() {
    const {
        tokenStatus,
        invalidMessage,
        register,
        errors,
        isSubmitting,
        isFormReady,
        onSubmit,
    } = useResetPasswordForm();

    return (
        <div className="w-full flex flex-col items-center">
            {/* Heading */}
            <h1 className="text-base font-bold text-center text-foreground mb-4 leading-snug">
                Create new password
            </h1>

            {tokenStatus === "validating" ? (
                <div
                    role="status"
                    aria-label="Verifying reset link"
                    className="w-full py-10 flex items-center justify-center text-muted-foreground"
                >
                    <FontAwesomeIcon
                        icon={faSpinner}
                        className="animate-spin text-xl"
                    />
                </div>
            ) : tokenStatus === "invalid" ? (
                <div className="w-full flex flex-col items-center gap-4">
                    <div
                        role="alert"
                        className="w-full px-4 py-3.5 rounded-2xl border border-destructive/30 bg-destructive/10 text-destructive text-sm font-medium text-center leading-snug"
                    >
                        {invalidMessage}
                    </div>

                    <Link
                        to="/forgot-password"
                        className="text-sm font-semibold text-foreground hover:underline"
                    >
                        Request a new reset link
                    </Link>

                    <Link
                        to="/login"
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                        Back to log in
                    </Link>
                </div>
            ) : (
                <>
                    {/* Reset Password Form */}
                    <form
                        noValidate
                        onSubmit={onSubmit}
                        className="w-full flex flex-col gap-1.5"
                    >
                        <FloatingInput
                            type="password"
                            autoComplete="new-password"
                            label="New password"
                            disabled={isSubmitting}
                            reserveErrorSpace
                            error={errors.password?.message}
                            {...register("password")}
                        />

                        <FloatingInput
                            type="password"
                            autoComplete="new-password"
                            label="Confirm password"
                            disabled={isSubmitting}
                            reserveErrorSpace
                            error={errors.password_confirmation?.message}
                            {...register("password_confirmation")}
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
                                "Create new password"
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
                </>
            )}
        </div>
    );
}

export default ResetPassword;
