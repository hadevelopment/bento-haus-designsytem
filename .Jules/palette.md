## 2025-05-15 - [Bauhaus ARIA Linkage Patterns]
**Learning:** In a Bauhaus-inspired design system where visual boundaries are tonal rather than lined, explicit ARIA linkage (label-to-input and input-to-description/error) is critical. Without these semantic connections, assistive technologies can struggle to navigate the "negative space" that defines the layout.
**Action:** Always use `useId()` in core form components to establish programmatic linkage between labels, inputs, and auxiliary feedback elements (hints/errors).
