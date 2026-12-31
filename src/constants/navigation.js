import {
    faChartColumn,
    faGhost,
    faHouse,
    faLock,
    faMagnifyingGlass,
    faPlus,
} from "@fortawesome/free-solid-svg-icons";
import {
    faBookmark,
    faEnvelope,
    faHeart,
    faPaperPlane,
    faUser,
} from "@fortawesome/free-regular-svg-icons";

export const NAV_ITEMS = {
    home: { label: "Home", to: "/", icon: faHouse, end: true },
    forYou: { label: "For you", to: "/", icon: faHouse, end: true },
    newThread: { label: "New thread", to: "/new-thread", icon: faPlus },
    search: { label: "Search", to: "/search", icon: faMagnifyingGlass },
    messages: { label: "Messages", to: "/messages", icon: faEnvelope },
    messagesAuth: { label: "Messages", to: "/messages", icon: faPaperPlane },
    activity: { label: "Activity", to: "/activity", icon: faHeart },
    profile: { label: "Profile", to: "/profile", icon: faUser },
    insights: { label: "Insights", to: "/insights", icon: faChartColumn },
};

export const PRIMARY_NAV = [
    NAV_ITEMS.home,
    NAV_ITEMS.newThread,
    NAV_ITEMS.search,
];

export const SECONDARY_NAV = [
    NAV_ITEMS.messages,
    NAV_ITEMS.activity,
    NAV_ITEMS.profile,
    NAV_ITEMS.insights,
];

export const AUTH_NAV = [
    NAV_ITEMS.forYou,
    NAV_ITEMS.search,
    NAV_ITEMS.messagesAuth,
    NAV_ITEMS.activity,
    NAV_ITEMS.profile,
    NAV_ITEMS.insights,
];

export const OTHER_FEEDS_NAV = [
    { label: "Following", to: "/following" },
    { label: "Saved", to: "/saved", icon: faBookmark },
    { label: "Liked", to: "/liked", icon: faHeart },
    { label: "Ghost posts", to: "/ghost-posts", rightIcon: faGhost },
    { label: "Archive", to: "/archive", icon: faLock },
];

export const MOBILE_NAV = [
    NAV_ITEMS.home,
    NAV_ITEMS.search,
    { ...NAV_ITEMS.newThread, highlight: true },
    NAV_ITEMS.activity,
    NAV_ITEMS.profile,
];

export const FOOTER_LINKS = [
    { label: "Threads Terms", to: "/terms" },
    { label: "Privacy Policy", to: "/privacy" },
    { label: "Cookies Policy", to: "/cookies" },
    { label: "Report a problem", to: "/report" },
];
