## 2025-05-22 - [AppInput Accessibility & Icon Pattern]
**Learning:** For a design system like Bauhaus-Bento, icons are critical visual anchors. When adding icons to inputs, a standard `relative` wrapper with `absolute` positioning is the preferred pattern. Additionally, using `useId()` for ARIA linkage is essential for ensuring that labels, hints, and error messages are properly associated with the input element, especially in modular systems.

**Action:** Always use `useId()` to link labels and descriptive text to inputs. Ensure `aria-describedby` only references IDs that are currently in the DOM to avoid screen reader confusion.
