## 2025-05-14 - [Bauhaus ARIA Linkage]
**Learning:** In a Bauhaus-inspired design system where visual boundaries are tonal rather than lined, explicit ARIA linkage (label-to-input and input-to-error/hint) is critical for assistive technologies to navigate the semantic 'negative space' correctly.
**Action:** Use Vue 3.5 `useId()` to generate stable IDs for programmatic linkage, prioritize error visibility in `aria-describedby`, and use `group-focus-within` on icons to provide visual focus cues without adding borders.
