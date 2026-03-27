## 2025-05-15 - [ARIA Association in AppInput]
**Learning:** Using `useId()` (Vue 3.5+) is the most robust way to generate unique IDs for ARIA attributes, ensuring that labels, hints, and errors are correctly linked to form inputs even when multiple instances exist on a page.
**Action:** Always use `useId()` for form components to manage `id`, `for`, and `aria-describedby` associations.
