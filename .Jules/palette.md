## 2025-05-15 - Standardizing Button Loading States
**Learning:** In the 'AppButton' component, hiding both 'leftIcon' and 'rightIcon' whenever 'loading' is true maintains visual focus on the loading indicator and follows established interaction standards. Using an animated spinner instead of static text provides better feedback for asynchronous operations.
**Action:** Always ensure that temporary interactive indicators (like spinners) take precedence over decorative elements (like icons) to reduce visual noise during state transitions.
