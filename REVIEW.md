# Repository Review Guidelines

## UI Craft & Design System Standards
- Always use explicit gap (e.g., `gap-1.5` / `gap: 6px`) between icons and adjacent labels.
- Never render plain `"Loading..."` text in workspace views; render `<LoadingCaret />` while waiting on data.
- Maintain concentric border-radius (`R_inner = R_outer - padding`) and clip flush children with `overflow: hidden`.
- Use CSS tokens from `src/styles/tokens.css` and design-system button primitives instead of hardcoded hex colors or raw `<button>` styles.
- Render dynamic numeric counts using `tabular-nums` and `<RollingValue>`.
- Never use direct `useEffect` for data fetching; avoid uncancelled fetch race conditions.
- Always explain why a permission-gated control is disabled via an accessible tooltip/title hint.
