## 2025-03-11 - [Input Accessibility]
**Learning:** Standard input components often miss proper linkage between labels, hints, and error messages, which breaks the experience for screen reader users. Using `useId()` in Vue 3.5+ ensures unique IDs for proper ARIA association.
**Action:** Always link `<label>` to `<input>` using `for`/`id`, and use `aria-describedby` to connect validation messages and hints to the input field.
