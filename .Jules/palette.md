## 2026-05-15 - ARIA Linkage in Bauhaus Design Systems

**Learning:** In design systems like Bauhaus-Bento that prioritize tonal shifts over hard borders, visual cues for form fields can be subtle. Robust ARIA linkage (using `useId()` for labels, hints, and error messages) is critical for accessibility to ensure screen readers can clearly communicate the state and purpose of "borderless" interactive elements.

**Action:** Always use `useId()` to generate unique IDs for form components and explicitly link them via `for`, `id`, and `aria-describedby` attributes.
