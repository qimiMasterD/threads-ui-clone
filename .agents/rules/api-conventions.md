# API & Data Schema Conventions

## 1. Match the Real Backend Schema Strictly
- **No Speculative Field Fallbacks:** Once a backend response shape is confirmed, use its exact field names (`post.user`, `post.user_id`, etc.) instead of carrying fallback branches for imaginary or legacy field names (e.g., do **not** write `post.user ?? post.author` or update a non-existent `item.author`).
- **Keep Mock Data Aligned:** If local mock data uses different keys than the real API, update the mock data to match the real API schema rather than adding fallback branches across components and hooks.

## 2. Confirmed Threads API Shapes & Patterns
- **Post author object:** Always `post.user` (with `id`, `username`, `name`, `avatar_url`, `verified`, `is_followed_by_auth`, `is_muted_by_auth`, `is_restricted_by_auth`) and `post.user_id`.
- **Reset password token validation:** `GET /auth/reset-password/validate?token=...` (query param, not `POST`).
- **Create post with media:** `POST /posts` accepts `multipart/form-data` directly (`content` + `media[]` files).
- **Delete post:** `POST /posts/:id` with `{ "_method": "DELETE" }` (Laravel method spoofing).
