import {
    Ban,
    Bookmark,
    ChartColumn,
    ChevronRight,
    EyeOff,
    FileText,
    Globe,
    Heart,
    History,
    Image,
    Link2,
    ListFilter,
    MapPin,
    MessageSquareWarning,
    Music,
    PartyPopper,
    Pin,
    Smile,
    StickyNote,
    Trash2,
    UserMinus,
    UserX,
} from "lucide-react";
import { QuoteBubbleIcon } from "@/components/icons";

export const MAX_POST_LENGTH = 500;
export const CHAR_COUNTER_THRESHOLD = 50;
export const MAX_MEDIA_FILES = 4;
export const ACCEPTED_MEDIA_TYPES =
    "image/jpeg,image/png,image/gif,image/webp,video/mp4,video/quicktime";

export const CREATE_COMPOSER_TOOLS = [
    { id: "image", label: "Attach media", icon: Image },
    { id: "gif", label: "Attach a GIF", isGifBadge: true },
    { id: "heart", label: "Add sticker", icon: Heart },
    { id: "emoji", label: "Add emoji", icon: Smile },
    { id: "note", label: "Add sticky note", icon: StickyNote },
    { id: "poll", label: "Add a poll", icon: ListFilter },
    { id: "celebrate", label: "Add celebration", icon: PartyPopper },
    { id: "quote", label: "Quote a thread", icon: QuoteBubbleIcon },
    { id: "text", label: "Add text attachment", icon: FileText },
    { id: "location", label: "Add location", icon: MapPin },
    { id: "music", label: "Add music", icon: Music },
];

export const QUOTE_COMPOSER_TOOLS = [
    { id: "image", label: "Attach media", icon: Image },
    { id: "gif", label: "Attach a GIF", isGifBadge: true },
    { id: "heart", label: "Add sticker", icon: Heart },
    { id: "emoji", label: "Add emoji", icon: Smile },
    { id: "note", label: "Add sticky note", icon: StickyNote },
    { id: "poll", label: "Add a poll", icon: ListFilter },
    { id: "text", label: "Add text attachment", icon: FileText },
    { id: "location", label: "Add location", icon: MapPin },
    { id: "music", label: "Add music", icon: Music },
];

export const REPLY_COMPOSER_TOOLS = [
    { id: "image", label: "Attach media", icon: Image },
    { id: "gif", label: "Attach a GIF", isGifBadge: true },
    { id: "emoji", label: "Add emoji", icon: Smile },
    { id: "note", label: "Add sticky note", icon: StickyNote },
    { id: "poll", label: "Add a poll", icon: ListFilter },
    { id: "quote", label: "Quote a thread", icon: QuoteBubbleIcon },
    { id: "text", label: "Add text attachment", icon: FileText },
    { id: "location", label: "Add location", icon: MapPin },
    { id: "music", label: "Add music", icon: Music },
];

export const OTHER_POST_OPTION_GROUPS = [
    [{ id: "copy_link", label: "Copy link", icon: Link2 }],
    [
        { id: "save", label: "Save", activeLabel: "Unsave", icon: Bookmark },
        { id: "not_interested", label: "Not interested", icon: EyeOff },
    ],
    [
        {
            id: "add_to_feed",
            label: "Add to feed",
            icon: ChevronRight,
            iconClass: "size-4 text-muted-foreground",
        },
    ],
    [
        { id: "mute", label: "Mute", icon: UserX },
        {
            id: "restrict",
            label: "Restrict",
            activeLabel: "Restricted",
            icon: UserMinus,
        },
        { id: "block", label: "Block", icon: Ban, destructive: true },
        {
            id: "report",
            label: "Report",
            icon: MessageSquareWarning,
            destructive: true,
        },
    ],
];

export const OWN_POST_OPTION_GROUPS = [
    [
        { id: "insights", label: "Insights", icon: ChartColumn },
        { id: "copy_link", label: "Copy link", icon: Link2 },
    ],
    [
        { id: "save", label: "Save", activeLabel: "Unsave", icon: Bookmark },
        { id: "pin", label: "Pin to profile", icon: Pin },
        { id: "archive", label: "Archive", icon: History },
        {
            id: "hide_counts",
            label: "Hide like and share counts",
            icon: EyeOff,
        },
        {
            id: "reply_options",
            label: "Reply options",
            icon: ChevronRight,
            iconClass: "size-4 text-muted-foreground",
        },
    ],
    [{ id: "delete", label: "Delete", icon: Trash2, destructive: true }],
];

export const SHARE_POST_ACTIONS = [
    { id: "copy_link", label: "Copy link", icon: Link2 },
    { id: "copy_as_image", label: "Copy as image", icon: Image },
    { id: "embed_code", label: "Embed code", icon: Globe },
];

export const COPY_IMAGE_THEMES = [
    {
        id: "light",
        label: "Light theme",
        swatchClass: "bg-white border-neutral-300",
    },
    {
        id: "dark",
        label: "Dark theme",
        swatchClass: "bg-neutral-950 border-neutral-700",
    },
];

export const COPY_IMAGE_FORMATS = [
    { id: "auto", label: "Auto", aspectClass: "" },
    { id: "square", label: "Square", aspectClass: "aspect-square" },
    { id: "instagram", label: "Instagram post", aspectClass: "aspect-4/5" },
];

export const EMBED_THEMES = [
    { id: "light", label: "Light" },
    { id: "dark", label: "Dark" },
    { id: "auto", label: "Auto" },
];

export const MAX_REPORT_DESCRIPTION_LENGTH = 1000;

export const DEFAULT_REPLY_PERMISSION = "everyone";

export const REPLY_PERMISSION_OPTIONS = [
    { value: "everyone", label: "Anyone" },
    { value: "followers", label: "Your followers" },
    { value: "following", label: "Profiles you follow" },
    { value: "mentions", label: "Profiles that you mention" },
];

export const REPORT_REASONS = [
    { value: "spam", label: "Spam" },
    { value: "harassment", label: "Harassment" },
    { value: "hate_speech", label: "Hate speech" },
    { value: "violence", label: "Violence" },
    { value: "other", label: "Other" },
];

export const REPORT_REASON_VALUES = REPORT_REASONS.map((item) => item.value);
