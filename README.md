# Threads UI Clone

A full-featured Threads web application built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **Base UI / Shadcn**, **Redux Toolkit**, and **React Router**.

---

## Tech Stack

- **Core:** React 19, Vite 8 (with React Compiler), React Router 8
- **State & Networking:** Redux Toolkit, Redux Persist, Axios (with automatic JWT refresh-token handling)
- **Styling & UI:** Tailwind CSS v4, Base UI (`@base-ui/react`), Lucide Icons, Font Awesome
- **Forms & Validation:** `react-hook-form`, Yup (`@hookform/resolvers`)
- **Utilities:** `html-to-image`, `react-copy-to-clipboard`, `dompurify`

---

## Prerequisites

- **Node.js** `v18+` (recommended `v20+`)
- **npm** `v9+`

---

## Getting Started

### 1. Clone & enter the project directory

```bash
git clone https://github.com/qimiMasterD/threads-ui-clone.git
cd threads-ui-clone
```

### 2. Install dependencies

```bash
npm install --legacy-peer-deps
```

> **Note:** Use `--legacy-peer-deps` because `react-helmet@6.1.0` specifies peer dependencies for React `<=18`, while this project runs React 19.

### 3. Environment variables

Verify that a `.env` file exists at the project root with the API base URL:

```env
VITE_BASE_API=https://threads.f8team.dev/api
```

### 4. Run the development server

```bash
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## Application Routes

| Route | Layout | Description |
| :--- | :--- | :--- |
| `/` | `DefaultLayout` | Main feed with infinite scroll & create thread composer |
| `/@:username/post/:postId` | `DefaultLayout` | Thread detail page with paginated replies & inline reply bar |
| `/:username/post/:postId/embed` | `EmbedLayout` | Standalone responsive embed view (`?theme=light\|dark`) for `<iframe>` |
| `/login` | `AuthLayout` | User sign in (supports status banners from verify-email & reset-password) |
| `/register` | `AuthLayout` | User registration with debounced username/email validation |
| `/verify-email?token=...` | `AuthLayout` | Automatic email verification & redirect to `/login` |
| `/forgot-password` | `AuthLayout` | Request a password reset link |
| `/reset-password?token=...` | `AuthLayout` | Token validation & new password form |

---

## Implemented Features

### Authentication
- **Sign up (`/register`):** Form validation with Yup, debounced username/email availability checks, and `x-origin` header for verification email links.
- **Email verification (`/verify-email?token=...`):** Automatically verifies the token on mount (`POST /auth/verify-email`), handles loading & invalid/expired link states, and redirects to `/login` with a success banner via router state (`{ verified: true }`).
- **Sign in (`/login`):** JWT authentication stored in `localStorage` with automatic access-token refresh via Axios interceptors.
- **Password recovery (`/forgot-password`, `/reset-password?token=...`):** Request reset link, validate token (`GET /auth/reset-password/validate`), reset password, and redirect to `/login` with confirmation banner.

### Feed & Post Interactions
- **Infinite scroll feed (`/`):** Paginated feed (`GET /posts/feed`) using IntersectionObserver (`useInfiniteScroll`).
- **Create thread:** Modal composer supporting text + up to 4 image/video uploads (`multipart/form-data`), instant blob preview URLs with automatic `URL.revokeObjectURL` cleanup, and character counter.
- **Optimistic interactions:** Like (`POST /posts/:id/like`), Repost (`POST /posts/:id/repost` with Repost/Quote popover), and Save (`POST /posts/:id/save`) with optimistic UI updates, debouncing, serialized in-flight sync, and rollback on failure.
- **Post options menu:**
  - Copy post link (`react-copy-to-clipboard` + toast)
  - Save / Unsave (synced between options menu & footer bookmark)
  - Not interested / Hide post (`POST /posts/:id/hide`)
  - Mute user (`POST /users/:id/mute`, removes all posts by that user from the feed)
  - Restrict user (`POST /users/:id/restrict`, updates option state across posts)
  - Block user (`POST /users/:id/block`) & Delete own post (`POST /posts/:id` with `_method: "DELETE"`) with abortable confirmation dialogs (`AbortController`)
  - Report post (`POST /posts/:id/report`) with reason selector and validated optional description

### Thread Detail & Replies
- **Post detail (`/:userId/post/:postId`):** Full post view, Sort & Activity bar, inline `Reply to ...` trigger bar, and paginated replies (`GET /posts/:id/replies`) with infinite scroll and `· Author` badges.
- **Reply modal (`POST /posts/:id/reply`):** Text + media uploads (up to 4), `Post options` reply-permission popover (`everyone`, `followers`, `following`, `mentions`), and debounced topic search autocomplete (`GET /topics/search?q=...`) with layered popover dismissal.
- **Topic tags:** Displays `username > Topic` across feed cards, detail views, quoted previews, image exports, and embeds when a post has a topic.

### Share, Copy as Image & Embed
- **Share modal:** Quick access to Copy link, Copy as image, and Embed code.
- **Copy as image:** Light/Dark card preview toggle, `Show metrics` toggle, `Auto` / `Square` / `Instagram post` aspect ratio selector, and PNG download/clipboard copy powered by `html-to-image`.
- **Embed page & modal:**
  - Standalone `/:username/post/:postId/embed` route using `EmbedLayout` (no sidebar or navigation), responsive card, full timestamp, `"View on Threads"` link, and Light/Dark/Auto theme support.
  - `EmbedModal` with `Light | Dark | Auto` theme switcher (instant preview updates via `postMessage`), live `<iframe>` preview with auto-height, and one-click copy of the `<iframe>` embed code.

### Appearance & Responsive Design
- Light, Dark, and Auto (system) theme switching persisted in `localStorage`.
- Responsive layout across desktop (left + right sidebars), tablet (compact icon sidebar), and mobile (top header + bottom navigation bar).

---

## Project Structure

```text
src/
├── components/
│   ├── icons/          # Custom SVG icon components
│   ├── post/           # Core post views, actions/, and modals/
│   └── ui/             # Base UI / Shadcn primitives (dialog, popover, toast, etc.)
├── constants/          # Centralized static options, limits, and configs
├── data/               # Fallback mock post data
├── hooks/
│   ├── auth/           # Auth form & email verification hooks
│   ├── post/           # Feed, post detail, replies, interactions, and media hooks
│   ├── user/           # Mute, restrict, and block hooks
│   └── *.js            # Generic reusable hooks (debounce, infinite scroll, optimistic toggle)
├── layouts/            # DefaultLayout, AuthLayout, EmbedLayout
├── pages/              # Route pages (Home, PostDetail, Embed, Auth/*)
├── schemas/            # Yup validation schemas
├── services/           # API modules (authService, postService, topicService, userService)
├── store/              # Redux Toolkit store & authSlice
└── utils/              # HTTP client, formatters, post normalizers, theme helpers
```
