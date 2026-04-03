## 2025-05-22 - [AppInput Accessibility & Icon Support]
**Learning:** Standardized accessibility for form inputs using Vue 3.5 `useId()` ensures robust label-input association and error/hint linking via `aria-describedby` and `aria-invalid`.
**Action:** Always use `useId()` to generate unique IDs for ARIA attributes in new form components. Ensure icons in inputs are absolutely positioned with `pointer-events-none` and appropriate padding on the input.
