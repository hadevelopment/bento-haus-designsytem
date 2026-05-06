## 2025-05-14 - [Semantic Input Delegation]
**Learning:** In wrapper-style form components, failing to use `inheritAttrs: false` causes standard HTML attributes (type, placeholder, name) to be applied to the container div instead of the input, breaking both functionality and accessibility expectations for screen readers.
**Action:** Always set `inheritAttrs: false`, bind `$attrs` to the internal interactive element, and use `useId()` for stable ARIA linkage between labels and inputs.
