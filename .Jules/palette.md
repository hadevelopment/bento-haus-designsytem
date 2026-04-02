## 2025-05-22 - [AppInput Accessibility & Icon Support]
**Learning:** Standard accessibility pattern for form inputs in this codebase: link labels via 'id'/'for', associate hint/error text via 'aria-describedby', and set 'aria-invalid' based on error state. Using Vue 3.5's `useId()` is the most efficient way to generate these unique IDs within components.
**Action:** Always implement these ARIA attributes in form components. For icons inside inputs, use absolute positioning with 'pointer-events-none' and adjust padding on the input itself to prevent overlap.
