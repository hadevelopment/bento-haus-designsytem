## 2025-05-22 - Enhanced AppInput Accessibility & Micro-UX
**Learning:** Standard accessibility pattern for form inputs in this codebase: link labels via 'id'/'for', associate hint/error text via 'aria-describedby', and set 'aria-invalid' based on error state. Using Vue 3.5's `useId()` ensures unique IDs for these linkages.
**Action:** When a component uses a wrapper element (like a div surrounding an input), set `inheritAttrs: false` to manually bind `$attrs` to the internal interactive element, ensuring proper attribute and event propagation while maintaining layout integrity.
>>>>>>> REPLACE
<<<<<<< SEARCH
- Standard accessibility pattern for form inputs in this codebase: link labels via 'id'/'for', associate hint/error text via 'aria-describedby', and set 'aria-invalid' based on error state.
=======
- Standard accessibility pattern for form inputs in this codebase: link labels via 'id'/'for', associate hint/error text via 'aria-describedby', and set 'aria-invalid' based on error state. Using Vue 3.5's `useId()` ensures unique IDs for these linkages.
>>>>>>> REPLACE
<<<<<<< SEARCH
- When binding attributes to an internal input element in a component with 'inheritAttrs: false', ensure that the ':id' attribute is placed *after* 'v-bind="$attrs"' to prevent external IDs from breaking internal accessibility linkages.
=======
- When binding attributes to an internal input element in a component with 'inheritAttrs: false', ensure that the ':id' attribute is placed *after* 'v-bind="$attrs"' to prevent external IDs from breaking internal accessibility linkages.
- When a component uses a wrapper element (like a div surrounding an input), set `inheritAttrs: false` to manually bind `$attrs` to the internal interactive element, ensuring proper attribute and event propagation while maintaining layout integrity.
>>>>>>> REPLACE
