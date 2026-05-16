## 2025-05-22 - [AppInput & AppButton Accessibility & UX]
**Learning:** In a Bauhaus-inspired design system with 'ghost borders' and filled surfaces, proper ARIA linkage and clear error states are critical because visual boundaries are defined by tonal differences rather than lines. Using `useId()` (Vue 3.5+) provides a reliable way to link labels, hints, and errors.
**Action:** Always use `useId()` for form components and implement `inheritAttrs: false` to delegate attributes directly to the interactive element for better semantics and to avoid attribute duplication.
