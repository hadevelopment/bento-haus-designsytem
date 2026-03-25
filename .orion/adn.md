# Project ADN: @bauhaus-ui/core — V-02 "Bauhaus-Bento"

**Mission**: Deliver a radical, gallery-grade Vue 3 component library built on the synthesis of Bauhaus geometric purity and the Bento modular composition system. "The Modernist Curator."

**Creative North Star**: Form follows function — but function is now architectural. We are not building pages; we are curating compositions. The interface recedes to let the content lead.

---

## Core Pillars

1. **Geometric Integrity (Bauhaus)**: Use of primary shapes (squares, circles) and industrial-scale typography. Zero tolerance for decorative clutter.
2. **Bauhaus Triad**: Red (#E63946), Blue (#0055FF), Yellow (#FFB703). Never introduce greens or purples — it breaks the logic.
3. **Modular Architecture (Bento)**: Compositions via intentional asymmetric grid (3+1 > 2+2). Bento cards use `rounded-xl` (1.5rem). Chips use `rounded-full`.
4. **The No-Line Rule**: Depth is defined through background tonal shifts (`surface` → `surface-container-low` → `surface-container-highest`), NEVER through 1px borders.
5. **The Silence**: Radical negative space is a design element. Double the spacing when in doubt. Major section gaps: min 88px.
6. **Glassmorphism Layer**: Floating elements (navbars, modals) use 80% opacity + 20px backdrop-blur. "The gallery light interior."
7. **Ambient Depth**: Shadows are felt (4%–7% opacity), not seen. If the shadow is visible as a dark smudge, it is too heavy.

---

## Typography: Two Voices

- **Display Voice (Space Grotesk)**: Geometric, wide, bold. Headlines, display text. Letter-spacing: -0.02em. Creates the dense "Bauhaus block" of text.
- **Functional Voice (Inter)**: Highly legible, neutral. Body, labels, captions. Letter-spacing for labels: +0.1rem, uppercase.

---

## Radius Hierarchy: The Geometry of Intent

| Token | Value | Use case |
|---|---|---|
| `--radius` (sharp) | 0rem | Industrial elements, dividers, structural |
| `--radius-md` | 0.75rem | Buttons — intentional softness |
| `--radius-bento` | 1.5rem | Cards — the Modernist signature |
| `--radius-chip` | 9999px | Chips / Tags — full pill |

---

## Surface Hierarchy: The No-Line Rule

| Token | Color | Use |
|---|---|---|
| `surface` | #fcf9f8 | Base page background |
| `surface-container-lowest` | #ffffff | Floating cards |
| `surface-container-low` | #f6f3f2 | Section backgrounds |
| `surface-container` | #f0eded | Sub-sections |
| `surface-container-high` | #eae7e7 | Input fills |
| `surface-container-highest` | #e5e2e1 | Pressed states |

---

## Utilities: Bauhaus-Bento Toolkit

- `glass` — Glassmorphism: 80% opacity + 20px blur
- `shadow-ambient` / `shadow-ambient-md` / `shadow-ambient-lg` — Felt depth
- `border-ghost` — outline-variant at 18% opacity (accessibility fallback ONLY)
- `gradient-primary` — 45° linear gradient Red (#E63946 → #c92134)

---

## Performance Profile

- **Stack**: Vite + TypeScript 5.9 + Vue 3.5 + Radix Vue
- **Styling**: Tailwind CSS v4 native + custom `@utility` directives
- **Build**: Multi-format UMD/ESM with tree-shaking
- **Library**: `class-variance-authority` for variant management

---

## Do's and Don'ts

### ✅ Do
- Embrace asymmetry in the Bento grid (3+1, not 2+2)
- Use "The Silence" — massive section spacing
- Glassmorphism for floating chrome
- Gradient on primary CTAs
- Uppercase + tight-tracking for headlines

### ❌ Don't
- Use 1px solid borders to section content (use tone shifts)
- Use visible, dark-smudge shadows
- Center everything (left-align for editorial tension)
- Introduce non-triad colors (green, purple, orange, pink)
- Use rounded corners on structural/industrial elements
