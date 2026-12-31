# React Architecture & DRY Principles

## 1. Component Extraction & Reusability
- **Rule of Two/Three:** Whenever JSX markup, UI patterns, or styling blocks appear more than once (or exceed ~40–50 lines of nested JSX inside a page/modal), extract them into a reusable component under `src/components/`.
- **Keep Modals & Pages Thin:** Modals and route pages should act only as layout orchestrators. Extract form sections, repeated list items, headers, footers, and action bars into smaller, focused sub-components.
- **Flexible Props:** Design extracted components to accept `children`, `className`, and `...props` so they remain composable without duplicating wrapper code.
- **Unique Sibling `key` Props:** Never assign the same `key` (e.g., `key={post.id}`) to two sibling elements inside the same parent/Fragment — duplicate keys cause React to lose track of old elements during updates and leave stale DOM nodes behind. When multiple siblings need to reset together on an ID change, wrap them in a single `<Fragment key={id}>` (or give each sibling a uniquely prefixed key).

## 2. Constants & Static Data
- **No Magic Values in JSX:** Never hardcode static arrays (e.g., dropdown options, navigation links, table columns, status mappings), regex patterns, or configuration values inside component files.
- **Centralized Storage:** Move all static data, enums, and configuration objects into `src/constants/` (organized by feature, e.g., `src/constants/modalOptions.js` or `src/constants/userConstants.js`) using `UPPER_SNAKE_CASE` naming.

## 3. Logic & Helpers
- **Pure Functions:** Extract repeated formatting, validation, or data-transformation logic into `src/utils/`.
- **Stateful Logic:** Extract repeated `useState` / `useEffect` / API-fetching patterns into custom hooks under `src/hooks/`.

## 4. Folder Organization & File Grouping
- **Group Hooks by Domain (`src/hooks/`):** Keep generic, domain-agnostic hooks (`useDebouncedCallback`, `useInfiniteScroll`, `useOptimisticToggle`) flat at `src/hooks/` root. Group domain-specific hooks into feature folders once a domain has 2+ hooks (e.g., `src/hooks/auth/`, `src/hooks/post/`, `src/hooks/user/`), each with an `index.js` barrel export.
- **Group Large Feature Component Folders by Role:** Inside a rich feature directory (like `src/components/post/`), keep core display components at the feature root and group specialized layers into dedicated subfolders (`actions/` for action bars & popovers, `modals/` for all feature modals — with multi-file modals nested as their own subfolder inside `modals/`).
- **Consider Carefully Before Nesting:** Do not create folders for single, standalone files (e.g., `UserAvatar.jsx`, `ConfirmDialog.jsx`, `CopyLinkButton.jsx`). Keep nesting shallow (at most 2–3 levels) so navigation stays fast and predictable.

## 5. Pre-Completion Self-Review
Before concluding any task, scan the modified files for:
1. Duplicated JSX blocks or Tailwind class strings that should be a component.
2. Hardcoded arrays, strings, or numbers that belong in `src/constants/`.
3. Oversized components (>150 lines) that should be split into smaller parts (consider carefully because some components really need that much line to understand the logic flow).
4. From the third above, ensure the best experience for the programmers to understand.
5. Loosely scattered related files that would be cleaner and easier to navigate if grouped into a dedicated folder (while avoiding unnecessary nesting for single files).

## 6. Agent Collaboration & Continuous Learning
- **Capture Mistakes as Rules (With Approval):** Whenever the user points out a mistake, bad pattern, or preference they don't want repeated, propose a concise rule to add to the appropriate `.agents/rules/*.md` file — **always ask for the user's explicit acceptance before editing the `.md` file**.
- **Clarify Before Guessing:** Whenever a task has insufficient or ambiguous information (e.g., unknown API endpoints, request/response schemas, edge-case UX, or unclear scope), pause, reason through what is known vs. missing, and ask the user targeted clarifying questions instead of making silent assumptions.
