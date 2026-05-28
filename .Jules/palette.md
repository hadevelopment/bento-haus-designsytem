## 2025-05-15 - Bauhaus ARIA Linkage Protocol
**Learning:** In a Bauhaus-inspired design system where visual boundaries are tonal rather than lined, explicit ARIA linkage (label-to-input and input-to-error/hint) is critical for assistive technologies to navigate the semantic 'negative space' correctly.
**Action:** Use `useId()` for robust ARIA linkage in all form components, ensuring `aria-describedby` prioritizes error states over hints to maintain clear feedback hierarchy.
