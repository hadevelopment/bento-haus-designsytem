## 2025-05-15 - [AppInput Accessibility & Icon Support]
**Learning:** Using Vue 3.5's `useId` provides a reliable way to generate unique IDs for ARIA linkage (label-for, aria-describedby) without requiring manual ID management from consumers. For complex inputs, prioritizing the error message in `aria-describedby` when both hint and error are present reduces screen reader verbosity.
**Action:** Implement `useId` in all future form components and follow the pattern of prioritizing error feedback in descriptive ARIA attributes.
