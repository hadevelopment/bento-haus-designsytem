## 2025-05-14 - Bauhaus Accessibility Linkage
**Learning:** In a Bauhaus-inspired design system where visual boundaries are tonal rather than lined, explicit ARIA linkage (label-to-input and input-to-error/hint linkage) is critical for assistive technologies to navigate the semantic 'negative space' correctly.
**Action:** Always use `useId()` for stable ID linkage in form components and ensure `aria-describedby` prioritizes critical validation feedback.
