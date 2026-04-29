## 2025-05-15 - [AppInput] Accessible Icon Integration
**Learning:** In the Bauhaus-Bento design system, components like `AppInput` should prioritize error messages over hints in `aria-describedby` to avoid screen reader clutter. Using `useId()` (Vue 3.5+) ensures stable ARIA linkages.
**Action:** When implementing inputs with icons, use explicit padding classes (e.g., `pl-10`, `pr-10`) to prevent overlap and use `inheritAttrs: false` to delegate attributes to the internal input element for better accessibility.
