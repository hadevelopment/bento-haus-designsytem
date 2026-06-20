# Palette's Journal - Critical UX/Accessibility Learnings

This journal records critical UX/accessibility learnings discovered while working on the @bauhaus-ui/core repository.

## 2025-05-15 - Bauhaus ARIA Linkage Pattern
**Learning:** In a Bauhaus-inspired design system where visual boundaries are tonal rather than lined, explicit ARIA linkage (label-to-input and input-to-error/hint linkage) is critical for assistive technologies to navigate the semantic 'negative space' correctly.
**Action:** Always use `useId()` for stable, unique IDs and link labels (`for`), inputs (`id`), and descriptions (`aria-describedby`) in all form components.
