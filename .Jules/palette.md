## 2025-05-15 - [AppInput Accessibility & Iconography]
**Learning:** Proper linkage between labels and inputs using `useId()` (Vue 3.5+) is essential for screen reader compatibility. Additionally, `aria-describedby` should conditionally link to hint or error IDs to avoid cluttering the screen reader's output with redundant information.
**Action:** Use `useId()` in all form components and ensure `inheritAttrs: false` is used when wrapping native inputs to maintain full control over attribute delegation and styling.
