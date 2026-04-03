## 2025-05-22 - Standardized Accessible Loading States
**Learning:** Loading states in the Bauhaus-Bento system should provide both visual and structural feedback. Using '...' is insufficient for screen readers and inconsistent with the high-precision aesthetic.
**Action:** Always use an animated 'Loader2' icon with 'animate-spin' and 'aria-busy="true"' on the parent interactive element to ensure accessible and delightful feedback during async operations.
