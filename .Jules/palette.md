## 2025-05-15 - [Accessible Input Linkage with useId]
**Learning:** In a Bauhaus-inspired design system where visual boundaries are tonal rather than lines, proper ARIA linkage and clear error states are critical for accessibility. Using `useId()` (Vue 3.5+) to generate a base ID and derived IDs (e.g., `-hint`, `-error`) ensures unique and consistent linkage for `aria-describedby` and labels.
**Action:** Use `useId()` for all form components and implement `inheritAttrs: false` to delegate attributes directly to the internal interactive element.
