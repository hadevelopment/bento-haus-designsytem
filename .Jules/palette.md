## 2025-05-15 - Enhancing Form Accessibility in Bauhaus Systems
**Learning:** In a Bauhaus-inspired design system where visual boundaries are tonal rather than lined, explicit ARIA linkage (label-to-input and input-to-error/hint linkage) is critical for assistive technologies to navigate the semantic 'negative space' correctly.
**Action:** Always use `useId()` for stable, unique IDs and implement `aria-describedby` prioritizing error messages over general hints to ensure critical feedback is prioritized for screen reader users.
