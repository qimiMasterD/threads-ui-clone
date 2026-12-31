import { Link, NavLink } from "react-router";
import { useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faThreads } from "@fortawesome/free-brands-svg-icons";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
    AUTH_NAV,
    OTHER_FEEDS_NAV,
    PRIMARY_NAV,
    SECONDARY_NAV,
} from "@/constants/navigation";
import { selectIsAuthenticated } from "@/store/slices/authSlice";
import SidebarNavItem from "./SidebarNavItem";
import MoreMenu from "./MoreMenu";

function SideBar({ onOpenCreate }) {
    const isAuthenticated = useSelector(selectIsAuthenticated);

    if (isAuthenticated) {
        return (
            <div className="flex flex-col justify-between h-full select-none">
                <div className="flex flex-col gap-5">
                    {/* Brand + Top-Right More Button */}
                    <div className="flex items-center justify-center xl:justify-between px-1 xl:px-2 py-1">
                        <NavLink
                            to="/"
                            className="flex items-center gap-1.5 text-sidebar-foreground"
                        >
                            <FontAwesomeIcon
                                icon={faThreads}
                                className="text-2xl"
                            />
                            <span className="hidden xl:inline text-xl font-bold tracking-tight italic">
                                threads
                            </span>
                        </NavLink>

                        <div className="hidden xl:block">
                            <MoreMenu compact />
                        </div>
                    </div>

                    {/* Authenticated Main Navigation */}
                    <nav className="flex flex-col gap-1">
                        {AUTH_NAV.map((item) => (
                            <SidebarNavItem key={item.to} {...item} />
                        ))}
                    </nav>

                    {/* Other Feeds (visible on expanded xl+ sidebar) */}
                    <div className="hidden xl:flex flex-col gap-1 pt-2 border-t border-sidebar-border/60">
                        <div className="flex items-center justify-between px-3 py-1 text-xs text-muted-foreground">
                            <span>Other feeds</span>
                            <button
                                type="button"
                                className="hover:text-foreground transition-colors cursor-pointer"
                            >
                                Edit
                            </button>
                        </div>

                        <nav className="flex flex-col gap-0.5">
                            {OTHER_FEEDS_NAV.map(
                                ({ label, to, icon, rightIcon }) => (
                                    <NavLink
                                        key={to}
                                        to={to}
                                        className={({ isActive }) =>
                                            `flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-[15px] transition-colors ${
                                                isActive
                                                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                                                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                                            }`
                                        }
                                    >
                                        <span className="flex items-center gap-3.5 min-w-0">
                                            {icon && (
                                                <FontAwesomeIcon
                                                    icon={icon}
                                                    className="w-4 h-4 shrink-0"
                                                />
                                            )}
                                            <span className="truncate">
                                                {label}
                                            </span>
                                        </span>

                                        {rightIcon && (
                                            <FontAwesomeIcon
                                                icon={rightIcon}
                                                className="w-4 h-4 shrink-0 text-sidebar-foreground/80"
                                            />
                                        )}
                                    </NavLink>
                                )
                            )}
                        </nav>
                    </div>
                </div>

                {/* Bottom Actions: Compact More (md..xl) + New Thread Pill CTA */}
                <div className="flex flex-col gap-2">
                    <div className="xl:hidden">
                        <MoreMenu />
                    </div>

                    <button
                        type="button"
                        onClick={onOpenCreate}
                        title="New thread"
                        className={cn(
                            buttonVariants(),
                            "w-full h-11 rounded-full font-semibold text-sm bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
                        )}
                    >
                        <FontAwesomeIcon icon={faPlus} className="text-sm" />
                        <span className="hidden xl:inline">New thread</span>
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col justify-between h-full select-none">
            <div className="flex flex-col gap-6">
                {/* Brand */}
                <NavLink
                    to="/"
                    className="flex items-center justify-center xl:justify-start gap-1.5 px-3 py-1 text-sidebar-foreground"
                >
                    <FontAwesomeIcon icon={faThreads} className="text-2xl" />
                    <span className="hidden xl:inline text-xl font-bold tracking-tight italic">
                        threads
                    </span>
                </NavLink>

                {/* Primary Navigation */}
                <nav className="flex flex-col gap-1">
                    {PRIMARY_NAV.map((item) => (
                        <SidebarNavItem
                            key={item.to}
                            {...item}
                            onClick={
                                item.to === "/new-thread"
                                    ? onOpenCreate
                                    : undefined
                            }
                        />
                    ))}
                </nav>

                {/* Secondary Navigation */}
                <nav className="flex flex-col gap-1">
                    {SECONDARY_NAV.map((item) => (
                        <SidebarNavItem key={item.to} {...item} />
                    ))}
                </nav>

                {/* Log in CTA (visible on xl+ where sidebar is expanded) */}
                <div className="hidden xl:block px-1">
                    <Link
                        to="/login"
                        className={cn(
                            buttonVariants(),
                            "w-full h-10 rounded-xl font-semibold text-sm bg-primary text-primary-foreground hover:bg-primary/90"
                        )}
                    >
                        Log in
                    </Link>
                </div>
            </div>

            {/* Bottom More Popover */}
            <MoreMenu />
        </div>
    );
}

export default SideBar;
