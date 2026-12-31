import { NavLink } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { MOBILE_NAV } from "@/constants/navigation";

function MobileBottomNav({ onOpenCreate }) {
    return (
        <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 h-14 bg-background/95 backdrop-blur-md border-t border-border px-2 flex items-center justify-around">
            {MOBILE_NAV.map(({ label, to, icon, end, highlight }) => {
                if (to === "/new-thread") {
                    return (
                        <button
                            key={to}
                            type="button"
                            aria-label={label}
                            onClick={onOpenCreate}
                            className="flex items-center justify-center w-14 h-10 rounded-xl transition-colors bg-muted text-muted-foreground hover:text-foreground cursor-pointer"
                        >
                            <FontAwesomeIcon icon={icon} className="text-xl" />
                        </button>
                    );
                }

                return (
                    <NavLink
                        key={to}
                        to={to}
                        end={end}
                        aria-label={label}
                        className={({ isActive }) =>
                            `flex items-center justify-center w-14 h-10 rounded-xl transition-colors ${
                                highlight
                                    ? "bg-muted text-muted-foreground hover:text-foreground"
                                    : isActive
                                      ? "text-foreground"
                                      : "text-muted-foreground hover:text-foreground"
                            }`
                        }
                    >
                        <FontAwesomeIcon icon={icon} className="text-xl" />
                    </NavLink>
                );
            })}
        </nav>
    );
}

export default MobileBottomNav;
