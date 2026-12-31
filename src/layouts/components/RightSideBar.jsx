import { Link } from "react-router";
import { useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { Button } from "@/components/ui/button";
import { FOOTER_LINKS } from "@/constants/navigation";
import { selectIsAuthenticated } from "@/store/slices/authSlice";

function RightSideBar() {
    const isAuthenticated = useSelector(selectIsAuthenticated);

    // Right sidebar trending/suggestions API is skipped when logged in for now
    if (isAuthenticated) {
        return null;
    }

    return (
        <div className="flex flex-col gap-4">
            {/* Login / Sign up Card */}
            <div className="bg-muted/60 text-card-foreground border border-border rounded-3xl p-6 text-center flex flex-col items-center gap-4">
                <div className="space-y-1.5">
                    <h2 className="text-lg font-bold tracking-tight text-foreground">
                        Log in or sign up for Threads
                    </h2>
                    <p className="text-sm text-muted-foreground leading-snug">
                        See what people are talking about and join the conversation.
                    </p>
                </div>

                {/* Continue with Instagram button */}
                <Button
                    variant="outline"
                    className="w-full h-auto py-4 px-5 rounded-2xl bg-card text-card-foreground border-border hover:bg-accent/70 flex items-center justify-center gap-3 text-[15px] font-semibold shadow-xs"
                >
                    <FontAwesomeIcon icon={faInstagram} className="text-xl" />
                    <span>Continue with Instagram</span>
                </Button>

                <Link
                    to="/login"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                    Log in with username instead
                </Link>
            </div>

            {/* Footer */}
            <footer className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-2 text-xs text-muted-foreground">
                <span>© 2026</span>
                {FOOTER_LINKS.map((link) => (
                    <Link
                        key={link.to}
                        to={link.to}
                        className="hover:underline"
                    >
                        {link.label}
                    </Link>
                ))}
            </footer>
        </div>
    );
}

export default RightSideBar;
