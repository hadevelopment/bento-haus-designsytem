## 2025-05-15 - Enhancing AppInput Accessibility and Attribute Delegation
**Learning:** Form components wrapping native inputs need explicit attribute delegation (inheritAttrs: false) to ensure standard attributes like 'autocomplete' reach the correct element and don't duplicate on the wrapper. Robust accessibility linkage (labels/hints/errors) is best achieved using unique base IDs from 'useId()'.
**Action:** Always set 'inheritAttrs: false' for input wrappers and manually bind '$attrs' to the internal input. Use 'useId()' to generate stable IDs for ARIA associations.
