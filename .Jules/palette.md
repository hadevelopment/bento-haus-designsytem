## 2025-05-15 - [Accessible Input Pattern with useId]
**Learning:** For robust accessibility in Vue 3.5+, `useId()` should be used to generate unique IDs for form components. This ensures that labels, inputs, and descriptive text (hints/errors) are correctly linked even when multiple instances of the component are rendered on the same page.
**Action:** Use `useId()` in all new form-related components to bind `id`, `for`, and `aria-describedby` attributes.

## 2025-05-15 - [Icon Centering in Inputs]
**Learning:** When adding icons to input fields using absolute positioning, use `top-1/2 -translate-y-1/2` to ensure the icon is perfectly centered vertically across different browsers and input heights.
**Action:** Apply `absolute left-4 top-1/2 -translate-y-1/2` to icons inside relative input wrappers.
