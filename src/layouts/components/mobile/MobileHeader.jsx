import { Link } from "react-router";
import { useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faThreads } from "@fortawesome/free-brands-svg-icons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { selectIsAuthenticated } from "@/store/slices/authSlice";

function MobileHeader() {
    const isAuthenticated = useSelector(selectIsAuthenticated);

    return (
        <header className="md:hidden sticky top-0 z-30 h-14 bg-background/95 backdrop-blur-md border-b border-border px-4 flex items-center justify-center">
            <Link
                to="/"
                aria-label="Threads Home"
                className="text-foreground flex items-center justify-center"
            >
                <FontAwesomeIcon icon={faThreads} className="text-3xl" />
            </Link>

            {!isAuthenticated && (
                <Link
                    to="/login"
                    className={cn(
                        buttonVariants(),
                        "absolute right-4 h-8 px-4 rounded-xl text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
                    )}
                >
                    Log in
                </Link>
            )}
        </header>
    );
}

export default MobileHeader;
