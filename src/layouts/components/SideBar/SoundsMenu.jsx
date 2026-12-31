import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { SOUND_OPTIONS } from "@/constants/sidebar";

function SoundsMenu({ sounds, onToggleSound, onBack }) {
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
                <span className="text-[15px] font-semibold">Sounds</span>
            </div>

            <p className="text-sm text-muted-foreground leading-snug">
                Play a sound on this device when you receive new notifications
            </p>

            <div className="flex flex-col gap-3">
                {SOUND_OPTIONS.map(({ key, label }) => {
                    const enabled = sounds[key];
                    return (
                        <button
                            key={key}
                            type="button"
                            onClick={() => onToggleSound(key)}
                            className="flex items-center justify-between py-1 cursor-pointer"
                        >
                            <span className="text-[15px] font-semibold text-foreground">
                                {label}
                            </span>
                            <span
                                className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                                    enabled
                                        ? "bg-primary justify-end"
                                        : "bg-muted justify-start"
                                }`}
                            >
                                <span className="size-5 rounded-full bg-background shadow-xs" />
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default SoundsMenu;
