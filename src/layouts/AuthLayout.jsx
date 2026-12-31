import { Link, Outlet } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faThreads } from "@fortawesome/free-brands-svg-icons";
import { FOOTER_LINKS } from "@/constants/navigation";
import AuthQrCode from "@/layouts/components/auth/AuthQrCode";

function AuthLayout() {
    return (
        <div className="relative min-h-screen w-full overflow-x-hidden bg-background text-foreground flex flex-col justify-between">
            {/* Desktop Top Decorative Threads Artwork (hidden on mobile) */}
            <div
                aria-hidden="true"
                className="hidden md:flex pointer-events-none select-none absolute -top-12 lg:-top-10 inset-x-0 justify-center overflow-hidden z-0"
            >
                <picture className="w-360 lg:w-[1785px] max-w-none shrink-0">
                    <source
                        srcSet="https://static.cdninstagram.com/rsrc.php/yC/r/JlaY6JCPfe-.avif"
                        type="image/avif"
                    />
                    <source
                        srcSet="https://static.cdninstagram.com/rsrc.php/yd/r/odhNEU0wX4h.webp"
                        type="image/webp"
                    />
                    <img
                        alt=""
                        height="510"
                        width="1785"
                        src="https://static.cdninstagram.com/rsrc.php/yT/r/W1XGDwD01g_.webp"
                        className="w-full h-auto"
                    />
                </picture>
            </div>

            {/* Center Auth Outlet */}
            <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pt-12 pb-8 md:pt-56 lg:pt-64">
                {/* Mobile Threads Brand Icon (replaces top artwork on mobile) */}
                <Link
                    to="/"
                    aria-label="Threads Home"
                    className="md:hidden mb-4 text-foreground"
                >
                    <FontAwesomeIcon icon={faThreads} className="text-5xl" />
                </Link>

                <div className="w-full max-w-92.5">
                    <Outlet />
                </div>
            </main>

            {/* Desktop Bottom-Right QR Code (hidden on mobile) */}
            <AuthQrCode />

            {/* Bottom Legal / Policy Footer */}
            <footer className="relative z-10 w-full py-4 px-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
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

export default AuthLayout;
