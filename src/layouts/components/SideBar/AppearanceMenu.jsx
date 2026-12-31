import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { THEME_OPTIONS } from "@/constants/sidebar";

function AppearanceMenu({ theme, onSelectTheme, onBack }) {
    return (
        <div className="flex flex-col gap-4">
            <div className="relative flex items-center justify-center">
                <button
                    type="button"
                    aria-label="Back"
                    onClick={onBack}
                    className="absolute left-0 p-1.5 rounded-full hover:bg-accent text-foreground transition-colors cursor-pointer"
                >
                    <FontAwesomeIcon icon={faArrowLeft} className="text-sm" />
                </button>
                <span className="text-[15px] font-semibold">Appearance</span>
            </div>

            <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-muted">
                {THEME_OPTIONS.map(({ value, label, icon, text }) => {
                    const active = theme === value;
                    return (
                        <button
                            key={value}
                            type="button"
                            aria-label={label}
                            onClick={() => onSelectTheme(value)}
                            className={`h-10 rounded-xl text-sm font-medium border flex items-center justify-center transition-colors cursor-pointer ${
                                active
                                    ? "bg-card text-foreground border-border shadow-xs"
                                    : "border-transparent text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            {icon ? (
                                <FontAwesomeIcon
                                    icon={icon}
                                    className="text-base"
                                />
                            ) : (
                                text
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default AppearanceMenu;
