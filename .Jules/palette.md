## 2025-05-22 - [Accessible Form Inputs with useId]
**Learning:** Proper ARIA linkage between labels, inputs, and descriptions (hints/errors) significantly improves screen reader navigation and data entry confidence.
**Action:** Always use `useId()` in Vue 3.5+ to generate deterministic, unique IDs for `aria-describedby`, `id`, and `for` attributes in form components. Ensure `aria-describedby` only references IDs of elements that are currently rendered in the DOM.
