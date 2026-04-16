## 2025-05-15 - [Accessible Input Pattern]
**Learning:** Proper label-input association and ARIA descriptions for hints/errors are critical for screen reader users. Using unique IDs generated via `useId()` ensures these linkages are robust.
**Action:** Always implement `for`/`id` and `aria-describedby` in form components using the `useId()` hook to maintain high accessibility standards.

## 2025-05-15 - [Standardized Loading States]
**Learning:** Replacing static text like "..." with animated icons and `aria-busy` provides better visual and semantic feedback for async operations.
**Action:** Use the animated `Loader2` icon and `aria-busy="true"` for all components with a loading state to ensure a pleasant and accessible experience.
