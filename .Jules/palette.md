## 2025-05-14 - Bauhaus Accessibility: Semantic Negative Space
**Learning:** In a Bauhaus-inspired design system where visual boundaries are tonal rather than lined, explicit ARIA linkage (label-to-input and input-to-error/hint) is critical for assistive technologies to navigate the semantic 'negative space' correctly.
**Action:** Use 'useId()' for consistent ID generation and link inputs to their descriptions (hints/errors) via 'aria-describedby' and 'aria-invalid' while delegating native attributes via 'inheritAttrs: false'.
