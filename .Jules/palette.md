## 2026-05-20 - [AppInput Accessibility & Iconography]
**Learning:** Proper input accessibility requires linking labels via `for` and associating hint/error text via `aria-describedby` using stable, unique IDs. Vue 3.5's `useId()` is the preferred tool for this.
**Action:** Always use `useId()` for ARIA linkages in form components and ensure `aria-describedby` only references rendered element IDs.

## 2026-05-20 - [Component Prop Typing]
**Learning:** Using `any` for `class` or `icon` props triggers ESLint errors in this repository.
**Action:** Use `string | Record<string, boolean> | (string | Record<string, boolean>)[]` for `class` props and `Component` from `vue` for icon props.
