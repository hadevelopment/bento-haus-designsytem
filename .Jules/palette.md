## 2025-05-22 - [AppInput Accessibility & UX Enhancement]

**Learning:** Proper ARIA linkage between labels, hints, and error messages is critical for screen reader accessibility in a custom design system. Using Vue's `useId()` (Vue 3.5+) provides a reliable way to generate unique IDs for these connections. Furthermore, the design system's choice to replace hints with error messages must be reflected in the `aria-describedby` attribute to avoid referencing non-rendered DOM elements.

**Action:** When implementing or refactoring form components, always:
1. Use `useId()` to ensure unique IDs for ARIA attributes.
2. Link labels via `id` and `for`.
3. Associate hint and error text using `aria-describedby`.
4. Ensure `aria-describedby` strings only reference IDs of elements that are currently rendered in the DOM (e.g., conditionally include hint ID only when the hint is visible).
5. Set `aria-invalid` based on the existence of an error state.
6. Support internal icons with absolute positioning (`pointer-events-none`) and appropriate input padding (e.g., `pl-10`) to maintain design system visual consistency without breaking accessibility or functionality.
