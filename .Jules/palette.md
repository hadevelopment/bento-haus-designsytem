## 2025-05-31 - Bauhaus ARIA Protocol
**Learning:** In a Bauhaus-inspired design system where visual boundaries are tonal rather than lined, explicit ARIA linkage (label-to-input and input-to-error/hint) is critical for assistive technologies to navigate the semantic 'negative space' correctly.
**Action:** Use `useId()` in core atoms to ensure stable, unique IDs for `for` and `aria-describedby` attributes whenever form-related sub-elements (labels, hints, errors) are rendered.
