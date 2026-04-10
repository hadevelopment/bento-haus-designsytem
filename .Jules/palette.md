## 2025-05-15 - [Accessible AppInput with Icon Support]
**Learning:** Found that `AppInput` was missing critical accessibility features like label-input linkage and ARIA descriptions. Also lacked support for icons which are used in the Showcase but weren't fully supported in the component.
**Action:** Use `useId` for stable ARIA linkages, `inheritAttrs: false` to delegate attributes to the internal input, and provide explicit padding slots for icons to ensure visual and functional integrity.
