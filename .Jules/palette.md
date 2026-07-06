## 2025-05-23 - [Input Accessibility Pattern]
**Learning:** In a Bauhaus-inspired design system where visual boundaries are tonal rather than lined, explicit ARIA linkage (label-to-input and input-to-error/hint linkage) is critical for assistive technologies to navigate the semantic 'negative space' correctly.
**Action:** Always use Vue 3.5's `useId()` to generate stable, unique IDs for programmatic linkage between labels (via `for`), inputs (via `id`), and descriptions/errors (via `aria-describedby`).
