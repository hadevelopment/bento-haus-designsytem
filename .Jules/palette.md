## 2026-04-14 - Standardizing Form Accessibility and Icon Support

**Learning:** AppInput components often lack proper ARIA linkage and icon support even when the design system showcase implies they should exist. Using Vue 3.5's `useId()` and `inheritAttrs: false` is the most robust way to ensure that labels, hints, and error messages are correctly associated with the internal input element while maintaining full control over layout and styling.

**Action:** Always implement `useId()` for form elements and manually delegate attributes to the internal input to avoid accessibility gaps. Ensure dynamic padding is applied when icons are present to prevent visual overlap.
