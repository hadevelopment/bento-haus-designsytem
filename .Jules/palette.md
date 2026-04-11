## 2025-05-15 - [Form Input Accessibility & Iconography]
**Learning:** In a Bauhaus design system where lines are minimized, form inputs rely on tonal shifts. Correctly linking labels, hints, and errors via ARIA attributes (`aria-describedby`, `for`/`id`) is critical for accessibility when visual cues are subtle.
**Action:** Always use `useId()` in Vue 3.5+ to generate stable IDs and set `inheritAttrs: false` to ensure attributes like `aria-describedby` reach the internal `input` element in wrapped components.

## 2025-05-15 - [Button Loading States]
**Learning:** Replacing text-based loading indicators ("...") with animated icons and `aria-busy` significantly improves the perceived quality and accessibility of interactive elements.
**Action:** Standardize loading states across the component library using `Loader2` from Lucide and appropriate ARIA attributes.
