## 2025-05-07 - [Input Accessibility & Icon Pattern]
**Learning:** In the Bauhaus-Bento design system, 'AppInput' components prioritize error messages over hints in 'aria-describedby'; if both are present, only the error ID is linked to avoid screen reader clutter.
**Action:** Use `useId()` for stable ARIA linkage and implement `inheritAttrs: false` to delegate standard attributes to the internal interactive element.
