# Palette's Journal - Bauhaus-UI Core

## 2025-05-15 - [Accessible Input Pattern]
**Learning:** In a design system where visual boundaries are defined by tonal differences (filled surfaces) rather than lines, explicit ARIA linkage is crucial for accessibility. Using `useId()` for unique IDs and `inheritAttrs: false` for attribute delegation ensures that standard input behaviors (autocomplete, name, validation) are preserved while maintaining the custom Bauhaus-Bento wrapper structure.
**Action:** Always use `useId()` for form components and delegate `$attrs` to the internal interactive element to prevent attribute duplication and improve semantic structure.
