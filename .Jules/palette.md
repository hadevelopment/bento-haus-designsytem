## 2025-05-15 - [Accessible Input Pattern]
**Learning:** In a Bauhaus-inspired design system with "ghost borders", proper ARIA linkage and clear error states are critical because visual boundaries are minimal. Using `useId()` in Vue 3.5 provides a robust way to link labels, hints, and errors.
**Action:** Always use `useId()` for form components to ensure screen reader accessibility. Set `inheritAttrs: false` to delegate native input attributes while keeping styling on the wrapper.
