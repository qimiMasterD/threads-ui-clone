import { Link } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/ui/floating-input";
import { useRegisterForm } from "@/hooks/auth";

function Register() {
    const {
        register,
        errors,
        isSubmitting,
        onSubmit,
        onUsernameChange,
        onEmailChange,
    } = useRegisterForm();

    return (
        <div className="w-full flex flex-col items-center">
            {/* Heading */}
            <h1 className="text-base font-bold text-center text-foreground mb-4 leading-snug">
                Create an account
            </h1>

            {/* Register Form */}
            <form
                noValidate
                onSubmit={onSubmit}
                className="w-full flex flex-col gap-1.5"
            >
                <FloatingInput
                    type="text"
                    autoComplete="username"
                    label="Username"
                    disabled={isSubmitting}
                    reserveErrorSpace
                    error={errors.username?.message}
                    {...register("username", { onChange: onUsernameChange })}
                />

                <FloatingInput
                    type="email"
                    autoComplete="email"
                    label="Email"
                    disabled={isSubmitting}
                    reserveErrorSpace
                    error={errors.email?.message}
                    {...register("email", { onChange: onEmailChange })}
                />

                <FloatingInput
                    type="password"
                    autoComplete="new-password"
                    label="Password"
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
                    className="mt-1 w-full h-14 rounded-2xl text-[15px] font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
                >
                    {isSubmitting ? (
                        <FontAwesomeIcon
                            icon={faSpinner}
                            className="animate-spin text-base"
                        />
                    ) : (
                        "Sign up"
                    )}
                </Button>
            </form>

            {/* Login Link */}
            <p className="mt-4 text-sm text-muted-foreground text-center">
                Already have an account?{" "}
                <Link
                    to="/login"
                    className="font-semibold text-foreground hover:underline"
                >
                    Log in
                </Link>
            </p>
        </div>
    );
}

export default Register;
