<script setup lang="ts">
import { cn } from '@/shared/lib/utils'

/**
 * AppCard — The Bauhaus-Bento Building Block
 *
 * Philosophy:
 *   - No hard borders. Depth is created by surface tonal shifts ("stacked paper").
 *   - `bento` mode applies rounded-xl (1.5rem) — the "Modernist Curator" signature curve.
 *   - Hover = ambient shadow lift (4px depth) — felt, not seen.
 *   - Gradient and glass options for high-impact compositions.
 *
 * Surface Hierarchy (use these variants to layer depth):
 *   default  → surface-container-lowest (floating, lightest — on top of page)
 *   surface  → surface-container-low    (section background)
 *   muted    → surface-container        (deeper section, neutral)
 *   primary  → on-surface / dark        (architectural, inverted)
 *
 * Color Blocks (Bauhaus Triad — use sparingly, for emphasis):
 *   red / blue / yellow / dark
 */

interface AppCardProps {
    class?:    any;
    variant?:  'default' | 'surface' | 'muted' | 'primary' | 'red' | 'blue' | 'yellow' | 'dark' | 'glass' | 'outline';
    hover?:    boolean;
    bento?:    boolean;           // true = rounded-xl (Bento), false = sharp (Industrial)
    padding?:  'none' | 'sm' | 'md' | 'lg' | 'xl';
    ambient?:  boolean;           // Always show ambient shadow (not only on hover)
}

const props = withDefaults(defineProps<AppCardProps>(), {
    variant: 'default',
    hover:   true,
    bento:   true,
    padding: 'md',
    ambient: true,
})

/**
 * Surface Variants — No-Line Rule
 * Depth through 1–2% brightness tonal shifts, never hard-edge borders.
 * Ghost border (outline-variant at 15%) used ONLY when containment is required.
 */
const variants: Record<string, string> = {
    // Floating card layer — lives above surface-container-low sections
    default:  'bg-surface-container-lowest border-ghost text-on-surface',
    // Section layer — slightly off-white, separates content zones
    surface:  'bg-surface-container-low text-on-surface',
    // Deeper neutral — for contained sub-sections within a card
    muted:    'bg-surface-container text-on-surface',
    // Inverted — architectural dark block, the "Black" of the system
    primary:  'bg-on-surface text-surface-container-lowest',
    // Bauhaus Triad — Red (action/conflict)
    red:      'bg-primary text-primary-foreground',
    // Bauhaus Triad — Blue (structure/logic)
    blue:     'bg-secondary text-secondary-foreground',
    // Bauhaus Triad — Yellow (attention/light)
    yellow:   'bg-tertiary text-tertiary-foreground',
    // Industrial black — for dramatic typographic/CTA blocks
    dark:     'bg-[#1a1a1a] text-white',
    // Glassmorphism — floating overlays, navbars
    glass:    'glass border-ghost text-on-surface',
    // Outline only — ghost containment, minimal presence
    outline:  'bg-transparent border-ghost text-on-surface',
}

const paddings: Record<string, string> = {
    none: '',
    sm:   'p-4',
    md:   'p-6',
    lg:   'p-8',
    xl:   'p-12',
}
</script>

<template>
    <div
        :class="cn(
            // Structure
            'flex flex-col justify-between transition-all duration-300',
            // Radius: Bento curve vs Industrial sharp
            bento ? 'rounded-[var(--radius-bento)]' : 'rounded-none',
            // Variant (surface tier)
            variants[variant],
            // Padding
            paddings[padding],
            // Ambient shadow always present (subtle, architectural)
            ambient && 'shadow-ambient',
            // Hover: lift + deeper ambient (4px translate up = felt depth)
            hover && 'hover:shadow-ambient-lg hover:-translate-y-0.5 cursor-default',
            $props.class
        )"
    >
        <slot />
    </div>
</template>
