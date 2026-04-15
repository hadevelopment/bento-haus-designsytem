## 2025-05-15 - [AppInput Accessibility & Icon Pattern]
**Learning:** Standardized accessibility for form inputs in the Bauhaus-Bento system requires linking labels via `id`/`for`, associating hint/error text via `aria-describedby` (using `useId()` for uniqueness), and setting `aria-invalid`. Additionally, icon support in `AppInput` should use absolute positioning with dynamic padding (`pl-10`/`pr-10`) to prevent text overlap while maintaining the "filled surface" aesthetic.

**Action:** Always use `useId()` in input components to ensure ARIA attributes are correctly linked. Implement `inheritAttrs: false` when wrapping an input to delegate attributes like `name` or `autocomplete` directly to the `input` element while keeping layout classes on the wrapper.
