## 2025-05-22 - Semantic Negative Space & ARIA Linkage
**Learning:** In a Bauhaus-inspired design system where visual boundaries are tonal rather than lined, explicit ARIA linkage (label-to-input and input-to-error/hint linkage) is critical for assistive technologies to navigate the semantic 'negative space' correctly.
**Action:** Always use `useId()` for stable, unique IDs in form components and ensure `aria-describedby` prioritizes error states over hints to maintain clear validation hierarchy.
