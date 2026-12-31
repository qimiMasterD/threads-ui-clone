const THEME_STORAGE_KEY = "theme";
const VALID_THEMES = new Set(["light", "dark", "auto"]);

/**
 * Reads the persisted theme mode from localStorage, falling back to "light".
 */
export function getStoredTheme() {
    try {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        return VALID_THEMES.has(stored) ? stored : "light";
    } catch {
        return "light";
    }
}

/**
 * Applies the selected theme mode ("light" | "dark" | "auto") to the root document element
 * and persists it to localStorage.
 */
export function applyTheme(mode) {
    const nextMode = VALID_THEMES.has(mode) ? mode : "light";
    const root = document.documentElement;

    if (nextMode === "dark") {
        root.classList.add("dark");
    } else if (nextMode === "light") {
        root.classList.remove("dark");
    } else {
        const prefersDark = window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches;
        root.classList.toggle("dark", prefersDark);
    }

    try {
        localStorage.setItem(THEME_STORAGE_KEY, nextMode);
    } catch {
        // Ignore storage write errors (e.g. private mode / quota)
    }
}
