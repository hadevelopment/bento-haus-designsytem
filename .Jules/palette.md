## 2025-05-15 - [AppInput & AppButton Accessibility]
**Learning:** Proper attribute delegation in Vue components requires `inheritAttrs: false` and manual binding of `$attrs` to the internal interactive element to ensure standard HTML attributes work as expected. Linking labels and descriptive text (hints/errors) via `useId()` significantly improves the screen reader experience.
**Action:** Always use `useId()` for form components and ensure `$attrs` are delegated to the primary interactive element while keeping `class` and `style` on the root wrapper.
