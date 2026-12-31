/**
 * Formats large counts into compact notation (e.g. 1500 -> "1.5K", 1200000 -> "1.2M").
 */
export function formatCount(count) {
    const num = Number(count);
    if (Number.isNaN(num)) return count;
    if (num >= 1_000_000) {
        return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
    }
    if (num >= 1_000) {
        return `${(num / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
    }
    return num;
}

/**
 * Formats an ISO timestamp into Threads-style short relative time (e.g. "now", "15m", "6h", "3d").
 * If already a short string (like "20h" from mock data), returns it as-is.
 */
export function formatRelativeTime(dateInput) {
    if (!dateInput) return "";
    if (typeof dateInput === "string" && /^\d+[smhdw]$|^now$/i.test(dateInput.trim())) {
        return dateInput.trim();
    }

    const timestamp = new Date(dateInput).getTime();
    if (Number.isNaN(timestamp)) return String(dateInput);

    const diffSeconds = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));

    if (diffSeconds < 60) return "now";

    const diffMinutes = Math.floor(diffSeconds / 60);
    if (diffMinutes < 60) return `${diffMinutes}m`;

    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours}h`;

    const diffDays = Math.floor(diffHours / 24);
    if (diffDays < 7) return `${diffDays}d`;

    const diffWeeks = Math.floor(diffDays / 7);
    if (diffWeeks < 4) return `${diffWeeks}w`;

    return new Date(timestamp).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
    });
}

/**
 * Formats an ISO timestamp into a full Threads-style date/time string
 * (e.g. "15:02 · 30 Dec 2026").
 */
export function formatFullTimestamp(dateInput) {
    if (!dateInput) return "";
    const date = new Date(dateInput);
    if (Number.isNaN(date.getTime())) return String(dateInput);

    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const day = date.getDate();
    const month = date.toLocaleString("en-US", { month: "short" });
    const year = date.getFullYear();

    return `${hours}:${minutes} · ${day} ${month} ${year}`;
}

/**
 * Detects whether a media URL points to a video file (.mp4, .webm, .ogg, .mov).
 */
export function isVideoUrl(url) {
    if (typeof url !== "string") return false;
    return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);
}

/**
 * Detects whether a local File object is a video (.mp4, .mov, or video/* MIME type).
 */
export function isVideoFile(file) {
    if (!file) return false;
    return (
        Boolean(file.type?.startsWith("video/")) ||
        /\.(mp4|webm|ogg|mov)$/i.test(file.name || "")
    );
}
