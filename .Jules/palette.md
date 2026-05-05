## 2025-05-14 - Input Accessibility and Attribute Inheritance
**Learning:** For complex form components that wrap an interactive element, using `inheritAttrs: false` and manually binding `v-bind="$attrs"` to the internal input is crucial for preventing attribute duplication and ensuring semantic correctness. Proper ARIA linkage via `useId()` significantly improves screen reader navigation.
**Action:** Always disable attribute inheritance and use `v-bind="$attrs"` on the interactive element in wrapper components. Link labels and descriptions using `useId()`-generated IDs.

## 2025-05-14 - Showcase Page Verification
**Learning:** The 'ComponentsPage.vue' acts as a living style guide. When improving atoms, updating this page not only verifies the changes visually but also serves as documentation for other developers.
**Action:** Always update the relevant section of 'ComponentsPage.vue' when modifying shared UI components.
