## 2026-04-03 - [AppInput Accessibility & Icon Support]
**Learning:** Proper ARIA linkage using `useId()` (Vue 3.5+) is essential for form accessibility. When using wrappers for icons, ensure attributes like `id` and `aria-describedby` are passed directly to the interactive element.
**Action:** Always use `useId()` to generate stable, unique IDs for `label`, `input`, `hint`, and `error` elements to ensure robust screen reader support.

## 2026-04-03 - [ESLint Compliance in Bauhaus UI]
**Learning:** This codebase has strict ESLint rules against the `any` type and unused variable assignments for props.
**Action:** Use `string | string[] | Record<string, boolean>` for `class` props and omit the `const props =` assignment if the props aren't used in the script setup block.
