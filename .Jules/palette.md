## 2025-05-15 - [AppInput Accessibility & Icon Support]
**Learning:** Using `useId()` (Vue 3.5+) for unique input/label/hint/error IDs ensures robust accessibility without manual ID management. Linking labels via `for` and hints/errors via `aria-describedby` is a standard pattern for screen reader support.
**Action:** Always use `useId()` in form components to generate stable IDs for ARIA linkage. Prioritize error IDs over hint IDs in `aria-describedby` when both are present to reduce screen reader clutter.
