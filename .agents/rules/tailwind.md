# Tailwind CSS Conventions
- **Avoid arbitrary values when a standard scale utility exists.** Always prefer built-in spacing, sizing, and color tokens over bracketed pixel values (e.g., use `size-4.5` instead of `size-[18px]`, `w-4` instead of `w-[16px]`, `p-2.5` instead of `p-[10px]`).
- **Tailwind v4 / Standard Scale:** Remember that `1` unit equals `0.25rem` (`4px`), and half-steps (`0.25`, `0.5`, `0.75`, `1.5`, `2.5`, `3.5`, `4.5`, etc.) are valid standard utilities. Only use arbitrary bracket syntax `[...]` for non-standard values that have no scale equivalent (e.g., `size-[19px]`).
- **Tailwind v4 Transitions:** `scale-*` and `translate-*` compile to standalone CSS `scale` and `translate` properties (not `transform`). Use `transition-[scale,translate,opacity]` instead of `transition-[transform,opacity]` when animating them.
- Before finishing any UI edit, verify that no Tailwind linter warnings (`suggestCanonicalClasses`) are triggered.
