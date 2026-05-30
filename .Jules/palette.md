## 2025-05-15 - Bauhaus-Inspired ARIA Linkage Patterns

**Learning:** In a Bauhaus-inspired design system where visual boundaries are tonal rather than lined (filled surfaces), explicit ARIA linkage (label-to-input and input-to-error/hint) is critical. Assistive technologies need these semantic bridges to navigate what might visually appear as "negative space" correctly. Additionally, when using icons in filled-surface inputs, explicit padding (pl-4/pr-4) is safer than shorthand (px-4) to avoid `tailwind-merge` conflicts with icon-specific padding.

**Action:** Always use `useId()` for form components to ensure unique, predictable IDs for ARIA linkage. Prioritize explicit directional padding over shorthand when conditionally applying icon offsets.
