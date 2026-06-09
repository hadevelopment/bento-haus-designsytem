## 2025-05-14 - Bauhaus ARIA Linkage Patterns
**Learning:** In a Bauhaus-inspired design system where visual boundaries are tonal rather than lined, explicit ARIA linkage (label-to-input and input-to-error/hint linkage) is critical for assistive technologies to navigate the semantic 'negative space' correctly.
**Action:** Always use `useId()` (Vue 3.5+) to generate stable, unique IDs for programmatic linkage and ensure `inheritAttrs: false` is used when wrapping native elements to bind attributes correctly.
