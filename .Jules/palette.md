## 2025-05-15 - Standardizing Loading States and Icon Accessibility

**Learning:** In a Bauhaus-inspired design system with high-density layouts, a static "..." for loading states is insufficient and lacks visual "intent". Furthermore, decorative icons inside buttons should be explicitly hidden from screen readers to reduce noise, while the `aria-busy` attribute on the button itself provides the correct semantic state for the transition.

**Action:** Always use the animated `Loader2` icon for loading states in buttons, hide all decorative icons during loading to maintain focus on the spinner, and apply `aria-hidden="true"` to all decorative/redundant icons while using `aria-busy` on the interactive parent.
