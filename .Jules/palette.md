## 2025-05-15 - [AppInput] Robust ARIA and Flexible Icon Integration
**Learning:** Accessibility in form components is critical for screen reader users. Using `useId()` ensures unique linkages between labels, inputs, and descriptions (hints/errors). When adding icons, maintaining tonal hierarchy and avoiding layout regressions (like padding conflicts) is essential for a polished "lit-from-within" Bauhaus-Bento feel.
**Action:** Always link form labels and descriptions via `useId()` and use specific padding classes (e.g., `pl-4/pl-10`) instead of generic `px-4` to prevent overlap with icons.
