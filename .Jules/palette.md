## 2025-05-14 - Bauhaus Accessibility & Tonal Boundaries
**Learning:** In a Bauhaus design system where visual boundaries are defined by tonal differences (no borders), ARIA linkage and clear focus states are critical for accessibility. Misplacing `aria-hidden` as a class instead of an attribute breaks screen reader silence for decorative icons.
**Action:** Always verify `aria-hidden` and `aria-describedby` linkage using Playwright assertions. Ensure `aria-hidden="true"` is a standalone attribute.
