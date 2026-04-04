## 2025-05-14 - [Accessibility Enhancement for AppInput]
**Learning:** Standard form inputs in the Bauhaus-Bento system lacked proper ARIA associations, making them difficult for screen reader users. Using Vue 3.5's `useId()` provides a robust way to link labels, hints, and error messages.
**Action:** Always use `useId()` for form components and ensure `aria-describedby` and `aria-invalid` are correctly implemented. Use `inheritAttrs: false` to delegate attributes to the internal input element.
