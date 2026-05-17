## 2025-05-15 - [Bauhaus Accessibility Patterns]
**Learning:** In a Bauhaus-inspired design system with "ghost borders" and filled surfaces, proper ARIA linkage and clear error states are critical because visual boundaries are defined by tonal differences rather than lines. Screen readers and users with low vision rely on these semantic markers when traditional visual cues (like high-contrast borders) are absent by design.
**Action:** Always use 'useId' for stable ARIA linkage and ensure 'aria-invalid' is strictly tied to the component's error state in line-free UI systems.
