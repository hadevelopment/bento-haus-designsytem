## 2026-04-03 - [AppButton Loading State Accessibility]
**Learning:** Using a generic loading placeholder like "..." is poor for accessibility and visual feedback. Modern interfaces should use animated icons (like Loader2) with appropriate ARIA attributes (aria-busy, aria-live) to communicate state changes effectively to all users.
**Action:** Always prefer animated SVG icons for loading states and include ARIA busy/live attributes to ensure the UI state is programmatically determinable.
