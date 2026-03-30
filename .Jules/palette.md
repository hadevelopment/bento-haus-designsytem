## 2025-05-15 - [Accessible Input Pattern]
**Learning:** Standardized accessibility for form inputs requires linking labels via `id`/`for`, associating hint/error text via `aria-describedby`, and setting `aria-invalid` based on error state. Using `useId()` ensures unique IDs across multiple instances.
**Action:** Always use `useId()` and `aria-describedby` when creating or modifying input components. Ensure `aria-describedby` only references IDs that are currently rendered in the DOM. Place `:id` after `v-bind="$attrs"` to prevent external overrides from breaking internal linkages.
