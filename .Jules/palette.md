## 2025-05-15 - [Accessible Form Inputs]
**Learning:** Proper label/input association and ARIA descriptions (hint/error) significantly improve screen reader navigation. Using `useId()` (Vue 3.5+) is the preferred method for generating unique IDs in this design system.
**Action:** When creating or refactoring form components, always use `useId()` to link labels via `for`/`id` and associate helper text/errors via `aria-describedby`. Ensure attributes are bound to the internal input element using `inheritAttrs: false` and `v-bind="$attrs"`.
