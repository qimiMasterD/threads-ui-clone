import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AnimatePresence, motion } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faChevronRight,
    faEquals,
    faRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { applyTheme, getStoredTheme } from "@/utils/theme";
import { logout, selectIsAuthenticated } from "@/store/slices/authSlice";
import AppearanceMenu from "./AppearanceMenu";
import SoundsMenu from "./SoundsMenu";

const slideVariants = {
    enter: (dir) => ({ opacity: 0, x: dir * 20 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir * -20 }),
};

function MoreMenu({ compact = false }) {
    const dispatch = useDispatch();
    const isAuthenticated = useSelector(selectIsAuthenticated);

    const [moreOpen, setMoreOpen] = useState(false);
    const [menuView, setMenuView] = useState("main");
    const [direction, setDirection] = useState(1);
    const [theme, setTheme] = useState(getStoredTheme);
    const [sounds, setSounds] = useState({
        activity: true,
        messages: true,
    });

    const navigateMenu = (nextView, dir) => {
        setDirection(dir);
        setMenuView(nextView);
    };

    const handleOpenChange = (open) => {
        setMoreOpen(open);
        if (!open) {
            setDirection(-1);
            setMenuView("main");
        }
    };

    const handleSelectTheme = (mode) => {
        setTheme(mode);
        applyTheme(mode);
    };

    const toggleSound = (key) => {
        setSounds((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const handleLogout = () => {
        handleOpenChange(false);
        dispatch(logout());
    };

    return (
        <Popover open={moreOpen} onOpenChange={handleOpenChange}>
            <PopoverTrigger
                title="More"
                className={
                    compact
                        ? `size-9 flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                              moreOpen
                                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                          }`
                        : `w-full flex items-center justify-center xl:justify-start gap-4 px-3 py-2.5 rounded-xl text-[15px] transition-colors cursor-pointer ${
                              moreOpen
                                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                          }`
                }
            >
                <FontAwesomeIcon icon={faEquals} className="w-5 h-5 shrink-0" />
                {!compact && <span className="hidden xl:inline">More</span>}
            </PopoverTrigger>

            <PopoverContent
                side="right"
                align={compact ? "start" : "end"}
                sideOffset={12}
                positionMethod="fixed"
                className={`overflow-hidden transition-[width] duration-200 ${
                    menuView === "main" ? "w-64 p-1.5" : "w-72 p-4"
                }`}
            >
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                    <motion.div
                        key={menuView}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.16, ease: "easeOut" }}
                    >
                        {menuView === "main" && (
                            <div className="flex flex-col">
                                <button
                                    type="button"
                                    onClick={() => navigateMenu("appearance", 1)}
                                    className="flex items-center justify-between px-3.5 py-3 rounded-xl text-[15px] font-medium hover:bg-accent transition-colors cursor-pointer"
                                >
                                    <span>Appearance</span>
                                    <FontAwesomeIcon
                                        icon={faChevronRight}
                                        className="text-xs text-muted-foreground"
                                    />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => navigateMenu("sounds", 1)}
                                    className="flex items-center justify-between px-3.5 py-3 rounded-xl text-[15px] font-medium hover:bg-accent transition-colors cursor-pointer"
                                >
                                    <span>Sounds</span>
                                    <FontAwesomeIcon
                                        icon={faChevronRight}
                                        className="text-xs text-muted-foreground"
                                    />
                                </button>

                                <div className="my-1 border-t border-border" />

                                <button
                                    type="button"
                                    className="flex items-center justify-between px-3.5 py-3 rounded-xl text-[15px] font-medium hover:bg-accent transition-colors cursor-pointer"
                                >
                                    <span>Report a problem</span>
                                </button>

                                {isAuthenticated && (
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="flex items-center justify-between px-3.5 py-3 rounded-xl text-[15px] font-medium text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
                                    >
                                        <span>Log out</span>
                                        <FontAwesomeIcon
                                            icon={faRightFromBracket}
                                            className="text-xs"
                                        />
                                    </button>
                                )}
                            </div>
                        )}

                        {menuView === "appearance" && (
                            <AppearanceMenu
                                theme={theme}
                                onSelectTheme={handleSelectTheme}
                                onBack={() => navigateMenu("main", -1)}
                            />
                        )}

                        {menuView === "sounds" && (
                            <SoundsMenu
                                sounds={sounds}
                                onToggleSound={toggleSound}
                                onBack={() => navigateMenu("main", -1)}
                            />
                        )}
                    </motion.div>
                </AnimatePresence>
            </PopoverContent>
        </Popover>
    );
}

export default MoreMenu;
