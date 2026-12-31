import { useEffect, useState } from "react";
import { Outlet, useSearchParams } from "react-router";
import { cn } from "@/lib/utils";

const VALID_THEMES = new Set(["light", "dark", "auto"]);

function EmbedLayout() {
    const [searchParams] = useSearchParams();
    const [overrideTheme, setOverrideTheme] = useState(null);

    useEffect(() => {
        const handleMessage = (event) => {
            if (event.origin !== window.location.origin) return;
            const data = event.data;
            if (
                data?.type === "threads-embed-theme" &&
                VALID_THEMES.has(data.theme)
            ) {
                setOverrideTheme(data.theme);
            }
        };

        window.addEventListener("message", handleMessage);
        return () => window.removeEventListener("message", handleMessage);
    }, []);

    const activeTheme = overrideTheme ?? searchParams.get("theme") ?? "auto";
    const themeClass =
        activeTheme === "dark"
            ? "dark"
            : activeTheme === "light"
              ? "light"
              : "";

    return (
        <div
            className={cn(
                themeClass,
                "w-full min-h-screen bg-background text-foreground transition-colors duration-150"
            )}
        >
            <main className="w-full">
                <Outlet />
            </main>
        </div>
    );
}

export default EmbedLayout;
