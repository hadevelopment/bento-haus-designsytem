## 2025-05-15 - Accessible and Icon-Supported AppInput
**Learning:** Standardizing form components with unique IDs (`useId`), proper label association (`for`), and contextual ARIA descriptions (`aria-describedby`) significantly improves accessibility. Implementing icon support with explicit padding (pl-10/pr-10) prevents visual overlap while maintaining the Bauhaus aesthetic.
**Action:** Always use `useId` for internal linkage and `inheritAttrs: false` for wrapper-based form components to ensure attributes reach the interactive element.
