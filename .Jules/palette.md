## 2026-03-29 - [Accessible Form Inputs]
**Learning:** Standard accessibility pattern for form inputs in this codebase: link labels via 'id'/'for', associate hint/error text via 'aria-describedby', and set 'aria-invalid' based on error state. Using 'useId()' ensures unique IDs across multiple instances.
- Disable attribute inheritance on the wrapper component and bind '$attrs' to the input element.
- Ensure 'id' is bound *after* '$attrs' to maintain label-input linkage even if consumers provide custom IDs.
- 'aria-describedby' should only reference IDs of elements currently present in the DOM.
**Action:** Use 'useId()' for all future form components (selects, textareas) and ensure proper ARIA linkage and attribute binding order.
