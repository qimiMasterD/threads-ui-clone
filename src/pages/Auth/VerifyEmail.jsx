import { Link } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { buttonVariants } from "@/components/ui/button";
import { useVerifyEmail } from "@/hooks/auth";
import { cn } from "@/lib/utils";

function VerifyEmail() {
    const { status, errorMessage } = useVerifyEmail();

    return (
        <div className="w-full flex flex-col items-center">
            <h1 className="text-base font-bold text-center text-foreground mb-4 leading-snug">
                Verify your account
            </h1>

            {status === "verifying" ? (
                <div
                    role="status"
                    aria-label="Verifying your account"
                    className="w-full py-10 flex flex-col items-center justify-center gap-3 text-muted-foreground"
                >
                    <FontAwesomeIcon
                        icon={faSpinner}
                        className="animate-spin text-2xl text-foreground"
                    />
                    <p className="text-sm">Verifying...</p>
                </div>
            ) : (
                <div className="w-full flex flex-col items-center gap-3">
                    <div
                        role="alert"
                        className="w-full px-4 py-3.5 rounded-2xl border border-destructive/30 bg-destructive/10 text-destructive text-sm font-medium text-center leading-snug"
                    >
                        {errorMessage}
                    </div>

                    <Link
                        to="/login"
                        className={cn(
                            buttonVariants(),
                            "w-full h-14 rounded-2xl text-[15px] font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
                        )}
                    >
                        Go to log in
                    </Link>
                </div>
            )}
        </div>
    );
}

export default VerifyEmail;
