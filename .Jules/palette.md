## 2026-04-07 - Standardized Input Accessibility Pattern
**Learning:** For industrial-grade components like 'AppInput', ensuring robust linkage between labels, inputs, and descriptive text (hints/errors) is non-negotiable for screen reader support. Using 'useId' ensures unique associations even when multiple inputs are rendered.
**Action:** Always link labels via 'id'/'for', associate hint/error text via 'aria-describedby', and set 'aria-invalid' based on error state.
