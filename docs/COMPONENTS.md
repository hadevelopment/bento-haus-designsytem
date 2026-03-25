# 📐 Bauhaus-UI (V-02 "Bauhaus-Bento") — Component Guide

Built on the synthesis of **Bauhaus geometric purity** and the **Bento modular grid**.  
_"The Modernist Curator: we don't build pages, we curate compositions."_

---

## 🚀 Import

```typescript
import {
  AppButton, AppCard, AppBadge, AppInput, AppAvatar,
  AppDropdown, AppGrid, AppLayout, AppTabs, AppModal
} from '@/shared/ui'
```

---

## 🎨 Design System Quick Reference

| Principle | Rule |
|---|---|
| **No-Line Rule** | Never use `border-2 border-primary`. Depth = tonal surface shifts |
| **Bauhaus Triad** | Red `#E63946`, Blue `#0055FF`, Yellow `#FFB703`. Nothing else. |
| **The Silence** | Empty space is a design tool. Prefer `gap-16` → `gap-24` between sections |
| **Radius logic** | Industrial: `0` · Button: `0.75rem` · Card: `1.5rem` · Chip: `9999px` |
| **Glassmorphism** | Use `class="glass"` for navbars, modals, floating elements |
| **Ambient shadows** | Use `shadow-ambient` / `shadow-ambient-lg`. Never hard dark smudge |
| **Typography** | Space Grotesk (headlines) + Inter (body). Use `-tracking-tight` on display |

---

## 1. Layout & Composition

### `AppLayout`
The outermost canvas. Applies "The Silence" and optional glassmorphism header.

```vue
<AppLayout :glass="true" :bento="true">
  <template #header>
    <!-- Sticky glassmorphism header -->
  </template>

  <!-- Sections auto-spaced with gap-24 -->
  <section>...</section>
  <section>...</section>

  <template #footer>...</template>
</AppLayout>
```

**Props**: `bento` (default: true), `glass` (default: true), `contained` (default: true)

---

### `AppGrid`
The Bento compositor. The law of composition.

```vue
<!-- Classic Bauhaus asymmetry: 3+1 -->
<AppGrid :cols="4" :gap="6">
  <AppCard class="col-span-3">Wide hero content</AppCard>
  <AppCard class="col-span-1">Narrow accent</AppCard>
</AppGrid>
```

**Props**: `cols` (1–6, 12), `gap` (2, 4, 6, 8, 10, 12, 16)  
**Tip**: Cols are responsive — mobile-first breakpoints applied automatically.

---

## 2. AppCard _(Organism)_
The Bento building block. Depth through surface tonal stacking.

```vue
<!-- Surface hierarchy (use these to layer depth) -->
<AppCard variant="default">Floating card (on surface-container-low bg)</AppCard>
<AppCard variant="surface">Section background card</AppCard>
<AppCard variant="muted">Deeper neutral sub-section</AppCard>
<AppCard variant="dark">Industrial dark block</AppCard>
<AppCard variant="glass">Glassmorphism overlay</AppCard>

<!-- Bauhaus Triad (use sparingly — for emphasis) -->
<AppCard variant="red">Red action block</AppCard>
<AppCard variant="blue">Blue structural block</AppCard>
<AppCard variant="yellow">Yellow attention block</AppCard>
```

**Props**:  
- `variant`: `default` | `surface` | `muted` | `primary` | `red` | `blue` | `yellow` | `dark` | `glass` | `outline`
- `bento`: boolean (true = rounded-xl, false = sharp/industrial)
- `hover`: boolean (ambient shadow lift on hover)
- `padding`: `none` | `sm` | `md` | `lg` | `xl`

---

## 3. AppButton _(Atom)_

```vue
<!-- Primary: "lit-from-within" red gradient -->
<AppButton intent="primary">Deploy System</AppButton>

<!-- Secondary: Bauhaus Blue — structural action -->
<AppButton intent="secondary">Configure</AppButton>

<!-- Tertiary: pure label — maximum restraint -->
<AppButton intent="tertiary">Learn more</AppButton>

<!-- Warning: Bauhaus Yellow -->
<AppButton intent="warning">Review</AppButton>

<!-- With icons -->
<AppButton intent="primary" :leftIcon="Upload" size="lg">Upload Asset</AppButton>
```

**Intents**: `primary` | `secondary` | `tertiary` | `outline` | `ghost` | `danger` | `warning` | `success` | `info`  
**Sizes**: `sm` | `md` | `lg` | `icon`

---

## 4. AppInput _(Atom)_
No borders. Filled surface, ghost focus ring.

```vue
<AppInput
  label="Company Name"
  placeholder="Bauhaus GmbH"
  v-model="company"
  hint="This will appear on all invoices"
/>

<AppInput
  label="Email"
  type="email"
  v-model="email"
  error="Invalid email format"
/>
```

**Props**: `label`, `placeholder`, `type`, `modelValue`, `hint`, `error`, `disabled`

---

## 5. AppBadge _(Atom)_
Pill-shaped chips. `rounded-full` always.

```vue
<!-- Neutral state -->
<AppBadge>CRM</AppBadge>

<!-- Active/selected — secondary container (Bauhaus Blue) -->
<AppBadge variant="selected">Active</AppBadge>

<!-- Bauhaus Triad signals -->
<AppBadge variant="primary">Critical</AppBadge>
<AppBadge variant="warning">Pending</AppBadge>
<AppBadge variant="destructive">Error</AppBadge>
```

**Variants**: `default` | `selected` | `primary` | `secondary` | `warning` | `destructive` | `outline` | `ghost`

---

## 6. AppAvatar _(Atom)_
Grayscale that rewards attention.

```vue
<!-- Square (industrial, default) -->
<AppAvatar fallback="BH" size="md" shape="square" color="dark" />

<!-- Round with image (softness earned) -->
<AppAvatar src="/user.jpg" fallback="JD" size="lg" shape="round" />

<!-- Bento mode (signature card-level curve) -->
<AppAvatar fallback="AB" size="xl" shape="bento" color="secondary" />
```

**Props**:  
- `size`: `xs` | `sm` | `md` | `lg` | `xl`
- `shape`: `square` | `round` | `bento`
- `color`: `default` | `primary` | `secondary` | `tertiary` | `dark`

---

## 🏗️ Typical Bento Dashboard Composition

```vue
<AppLayout :glass="true">
  <template #header>
    <AppAvatar fallback="BH" shape="square" color="dark" />
    <AppBadge variant="selected">Dashboard</AppBadge>
  </template>

  <!-- Hero row: asymmetric 3+1 (Bauhaus uneven balance) -->
  <AppGrid :cols="4" :gap="6">
    <AppCard variant="dark" class="col-span-3 lg:col-span-3 min-h-[280px]">
      <h1 class="text-5xl font-black uppercase tracking-tight">System Status</h1>
    </AppCard>
    <AppCard variant="yellow" class="col-span-1">
      <AppBadge variant="warning">Live</AppBadge>
    </AppCard>
  </AppGrid>

  <!-- Data section: uniform 4-col -->
  <AppGrid :cols="4" :gap="6">
    <AppCard v-for="n in 4" :key="n" variant="default" padding="lg">
      <!-- KPI cards -->
    </AppCard>
  </AppGrid>
</AppLayout>
```

---

## 💡 Bauhaus-Bento Principles (Quick Recall)

1. **Start with layout** — The grid is your architecture.
2. **Layer surfaces** — Don't draw borders, shift color tones.
3. **Embrace asymmetry** — 3+1 beats 2+2. Always.
4. **Use "The Silence"** — If it's crowded, double the spacing.
5. **Color = information** — Red = action. Blue = structure. Yellow = attention.
6. **Kill the decorative** — Every element must justify its existence.
