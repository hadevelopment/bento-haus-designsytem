## 2025-05-15 - Enhancing Form Input Accessibility with ARIA Linkage
**Learning:** In a Bauhaus-inspired design system where visual boundaries are tonal rather than lined, explicit ARIA linkage (label-to-input and input-to-error/hint) is critical for assistive technologies to navigate the semantic "negative space" correctly.
**Action:** Always use `useId()` for generating unique IDs and ensure `aria-describedby` and `aria-invalid` are correctly applied when adding complex interactions like icons or error states to inputs.
