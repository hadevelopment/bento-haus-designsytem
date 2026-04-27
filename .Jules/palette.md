# Palette's Journal - Critical UX/Accessibility Learnings

## 2026-04-27 - [AppInput Accessibility & Icon Support]
**Learning:** Standardized accessibility patterns (useId, ARIA attributes) and proper attribute delegation (inheritAttrs: false) in Vue components ensure a consistent and screen-reader-friendly UI. Internal IDs must take precedence over external attributes to maintain accessibility linkages.
**Action:** Always use useId() for linking form elements and descriptive text. Set inheritAttrs: false when wrapping input elements to manually delegate attributes and apply component-specific styles to the root wrapper.
