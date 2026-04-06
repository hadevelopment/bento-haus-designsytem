## 2025-05-20 - [AppButton Loading State & Accessibility]
**Learning:** The previous text-based loading indicator (`...`) lacked visual weight and didn't provide enough feedback. Using an animated icon (`Loader2`) with the standard `aria-busy` attribute significantly improves the experience for both visual and screen-reader users.
**Action:** Always use `aria-busy` for loading states in interactive components and prioritize animated icons over text dots for better CTA feedback.
