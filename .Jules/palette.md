## 2026-04-13 - [AppInput Accessibility & Icon Support]
**Learning:** In the Bauhaus-Bento design system, 'AppInput' components prioritize error messages over hints in 'aria-describedby'; if both are present, only the error ID is linked to avoid screen reader clutter. Link labels via 'id'/'for' using 'useId()' (Vue 3.5+).
**Action:** When implementing form components, use 'useId()' for unique ARIA linkages and ensure 'inheritAttrs: false' is used when wrapping native inputs to maintain styling control while delegating attributes.
