## 2025-05-15 - AppInput Accessibility & Consistency
**Learning:** In a Bauhaus-inspired design system with 'ghost borders' and filled surfaces, visual boundaries are defined by tonal differences rather than lines. This makes proper ARIA linkage and clear error states even more critical for accessibility, as the visual cues might be more subtle than traditional interfaces.
**Action:** Always use `useId()` to generate stable IDs for form elements and ensure `aria-describedby` correctly links hints and errors to the input. Implement `aria-invalid` to programmatically signal error states.
