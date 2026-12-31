# Task Workflow & Approval Policy

## 1. Plan First, Implement After Approval
- Whenever the user requests a feature, bug fix, or refactor, **do not edit or create code files immediately**.
- First, inspect the relevant parts of the codebase and present a clear, detailed implementation plan covering:
  1. **Approach & flow:** How the feature/fix will work end to end (state, data flow, API calls, edge cases).
  2. **Files to create or modify:** Exact paths and what each file will be responsible for.
  3. **Open questions / assumptions:** Any missing requirements or trade-offs that need the user's input.
- **Wait for explicit user approval** (e.g., "ok", "go ahead", "do it") before writing or modifying code.

## 2. When to Skip the Gate
- Pure explanations, code reviews, or read-only codebase scans (no file edits).
- When the user explicitly instructs to apply a previously approved plan or rule update right away.
