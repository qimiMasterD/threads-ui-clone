import { faSun } from "@fortawesome/free-solid-svg-icons";
import { faMoon } from "@fortawesome/free-regular-svg-icons";

export const THEME_OPTIONS = [
    { value: "light", label: "Light mode", icon: faSun },
    { value: "dark", label: "Dark mode", icon: faMoon },
    { value: "auto", label: "Auto", text: "Auto" },
];

export const SOUND_OPTIONS = [
    { key: "activity", label: "Activity" },
    { key: "messages", label: "Messages" },
];
