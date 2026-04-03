## 2025-05-15 - [Accessible Input Patterns in Bauhaus-Bento]
**Learning:** Proper label-input association and ARIA descriptions (hints/errors) significantly improve accessibility for screen readers in complex geometric UIs. However, using `inheritAttrs: false` in Vue wrapper components requires manual care to ensure `class` and `style` remain on the root element to prevent layout regressions.
**Action:** Always manually apply `class` and `style` to the wrapper div when using `inheritAttrs: false` to redirect other attributes to an internal input.
