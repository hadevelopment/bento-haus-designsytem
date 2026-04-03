## 2025-05-22 - Accessibility and Micro-UX Enhancement for AppInput & AppButton
**Learning:** Modern Vue 3.5 `useId()` is highly effective for generating unique IDs for ARIA associations (label-to-input, aria-describedby) in design system components. Implementing `aria-busy` and animated spinners (like Lucide's `Loader2`) significantly improves the feedback loop for async actions.
**Action:** Always use `useId()` for form components and ensure `aria-busy` is implemented for all loading states.
