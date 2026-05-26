# Palette's Journal

Critical UX/accessibility learnings for @bauhaus-ui/core.

## 2025-05-15 - Standardizing Button Loading States
**Learning:** In a Bauhaus-inspired system where visual clarity and industrial precision are paramount, the loading state of a button should not only be visually distinct but also semantically clear. Using a standardized animated icon (like `Loader2`) and hiding decorative icons during loading reduces visual noise and focuses the user's attention on the pending operation. ARIA attributes like `aria-busy` are essential for screen reader users to understand the state change in a system that relies heavily on tonal shifts rather than lines.
**Action:** Always use `aria-busy="true"` and hide secondary icons when `loading` is active in `AppButton`. Ensure decorative icons are marked with `aria-hidden="true"`.
