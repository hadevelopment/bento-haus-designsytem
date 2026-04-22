## 2025-03-24 - Accessible Input Pattern with Icon Support

**Learning:** Combining Vue 3.5's `useId()` with `inheritAttrs: false` provides a robust foundation for accessible form components. It allows for reliable linkage between labels, inputs, and multi-state descriptions (hints vs. errors) while maintaining clean attribute delegation to the internal `input` element.

**Action:** Implement `useId()` in all form-related components to ensure ARIA attributes (`aria-labelledby`, `aria-describedby`) always have unique and valid targets. Use `defineOptions({ inheritAttrs: false })` to ensure standard HTML attributes (like `autocomplete` or `name`) are applied directly to the interactive element rather than the wrapper.
