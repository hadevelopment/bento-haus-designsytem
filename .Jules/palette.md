## 2025-05-15 - [Accessible Input Pattern with useId]
**Learning:** Using the Vue 3.5+ `useId()` hook allows for generating stable, unique IDs within components, which is essential for linking labels (`for`) and descriptive text (`aria-describedby`) to inputs in a way that is safe from collisions and server-side rendering mismatches.
**Action:** Default to using `useId()` for all new form components and retroactively apply it to existing ones to ensure robust ARIA linkages.
