import { Link, useLocation, useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faChevronRight, faSpinner } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/ui/floating-input";
import { toast } from "@/components/ui/toast";
import { loginSchema } from "@/schemas/authSchema";
import { loginUser } from "@/store/slices/authSlice";

function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const statusMessage = location.state?.verified
        ? "Account verified successfully. Please log in."
        : location.state?.message;

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: yupResolver(loginSchema),
        defaultValues: {
            login: "",
            password: "",
        },
    });

    const onValid = async (formData) => {
        try {
            await dispatch(loginUser(formData)).unwrap();
            navigate("/", { replace: true });
        } catch (errorMessage) {
            toast.error(errorMessage || "Invalid credentials");
        }
    };

    const onInvalid = (validationErrors) => {
        Object.values(validationErrors).forEach((fieldError) => {
            if (fieldError?.message) {
                toast.error(fieldError.message);
            }
        });
    };

    return (
        <div className="w-full flex flex-col items-center">
            {/* Heading */}
            <h1 className="text-base font-bold text-center text-foreground mb-4 leading-snug">
                <span className="md:hidden">
                    Log in or sign up with Meta Account
                </span>
                <span className="hidden md:inline">
                    Log in with your Instagram account
                </span>
            </h1>

            {/* Route State Status Message (e.g. after password reset) */}
            {statusMessage && (
                <div
                    role="status"
                    className="w-full mb-3 px-4 py-3 rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/70 dark:bg-emerald-950/60 dark:text-emerald-200 text-sm font-medium text-center leading-snug"
                >
                    {statusMessage}
                </div>
            )}

            {/* Login Form (react-hook-form + yup + RTK loginUser) */}
            <form
                noValidate
                onSubmit={handleSubmit(onValid, onInvalid)}
                className="w-full flex flex-col gap-2.5"
            >
                <FloatingInput
                    type="text"
                    autoComplete="username"
                    label="Email or username"
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.login)}
                    {...register("login")}
                />

                <FloatingInput
                    type="password"
                    autoComplete="current-password"
                    label="Password"
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.password)}
                    {...register("password")}
                />

                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-14 rounded-2xl text-[15px] font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
                >
                    {isSubmitting ? (
                        <FontAwesomeIcon
                            icon={faSpinner}
                            className="animate-spin text-base"
                        />
                    ) : (
                        "Log in"
                    )}
                </Button>
            </form>

            {/* Forgot Password */}
            <Link
                to="/forgot-password"
                className="mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
                Forgot password?
            </Link>

            {/* Short "or" Divider */}
            <div className="w-full flex items-center justify-center gap-3 my-5">
                <span className="h-px w-10 bg-border" />
                <span className="text-sm text-muted-foreground">or</span>
                <span className="h-px w-10 bg-border" />
            </div>

            {/* Continue with Instagram Card */}
            <button
                type="button"
                className="w-full py-4 px-5 rounded-2xl border border-border bg-card text-card-foreground hover:bg-accent/50 transition-colors flex items-center justify-between gap-3 cursor-pointer"
            >
                <span className="size-11 rounded-xl bg-linear-to-tr from-amber-400 via-pink-500 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <FontAwesomeIcon icon={faInstagram} className="text-2xl" />
                </span>

                <span className="text-[15px] font-bold text-foreground">
                    Continue with Instagram
                </span>

                <FontAwesomeIcon
                    icon={faChevronRight}
                    className="text-sm text-muted-foreground shrink-0"
                />
            </button>

            {/* Register Link */}
            <p className="mt-5 text-sm text-muted-foreground text-center">
                Don&apos;t have an account?{" "}
                <Link
                    to="/register"
                    className="font-semibold text-foreground hover:underline"
                >
                    Sign up
                </Link>
            </p>
        </div>
    );
}

export default Login;
