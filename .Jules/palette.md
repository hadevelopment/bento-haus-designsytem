## 2025-05-15 - Bauhaus ARIA linkage patterns
**Learning:** In a Bauhaus-inspired design system where visual boundaries are tonal rather than lined, explicit ARIA linkage (label-to-input and input-to-error/hint linkage) is critical for assistive technologies to navigate the semantic 'negative space' correctly.
**Action:** Use `useId()` for stable IDs and always link labels via `for` and hints/errors via `aria-describedby` in all form components.
