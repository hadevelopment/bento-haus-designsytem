## 2025-05-15 - Bauhaus ARIA Linkage Patterns
**Learning:** In a Bauhaus-inspired design system where visual boundaries are tonal rather than defined by lines, explicit ARIA linkage (label-to-input and input-to-description/error) is critical. Screen readers rely on these semantic associations to navigate the "negative space" that sighted users perceive through tonal differences.
**Action:** Always use `useId()` in Vue 3.5+ to generate stable, unique IDs for `for`, `id`, and `aria-describedby` attributes in form components to ensure accessible semantic structure.
