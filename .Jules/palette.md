## 2025-05-15 - Accessible Form Input Pattern
**Learning:** Modern Vue (3.5+) provides `useId` for stable, unique ID generation which is critical for linking labels and descriptions (hints/errors) to inputs. Combining this with `inheritAttrs: false` allows for clean attribute delegation to internal interactive elements while maintaining style control on the wrapper.
**Action:** Always use `useId` for form components. Set `inheritAttrs: false` when using wrappers and manually bind `$attrs` to the focusable element.

## 2025-05-15 - Icon Spacing Consistency
**Learning:** Using specific padding classes (e.g., `pl-10` for left icons, `pr-10` for right) instead of generic padding prevents overlap with absolutely positioned icons.
**Action:** Use conditional padding classes on inputs when icons are present to ensure layout stability.
