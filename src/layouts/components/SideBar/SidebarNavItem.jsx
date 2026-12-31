import { NavLink } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function SidebarNavItem({ to, icon, label, end = false, onClick }) {
    if (onClick) {
        return (
            <button
                type="button"
                title={label}
                onClick={onClick}
                className="w-full flex items-center justify-center xl:justify-start gap-4 px-3 py-2.5 rounded-xl text-[15px] transition-colors text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground cursor-pointer"
            >
                <FontAwesomeIcon icon={icon} className="w-5 h-5 shrink-0" />
                <span className="hidden xl:inline">{label}</span>
            </button>
        );
    }

    return (
        <NavLink
            to={to}
            end={end}
            title={label}
            className={({ isActive }) =>
                `flex items-center justify-center xl:justify-start gap-4 px-3 py-2.5 rounded-xl text-[15px] transition-colors ${
                    isActive
                        ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                        : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                }`
            }
        >
            <FontAwesomeIcon icon={icon} className="w-5 h-5 shrink-0" />
            <span className="hidden xl:inline">{label}</span>
        </NavLink>
    );
}

export default SidebarNavItem;
