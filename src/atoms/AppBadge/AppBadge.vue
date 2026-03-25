<script setup lang="ts">
import { cva, type VariantProps } from 'class-variance-authority'

/**
 * AppBadge — Bauhaus-Bento Selection Chips & Tags
 *
 * Principles:
 *   1. ROUND-FULL: All chips use rounded-full (pill geometry).
 *      "Smaller nested components get the pill — it's hierarchically correct."
 *   2. SECONDARY CONTAINER: Functional accent chips use secondary_container (blue)
 *      for active/selected state. This is the Bauhaus "Blue" functional accent.
 *   3. DENSE TYPOGRAPHY: 9px font, black weight, uppercase 0.2em tracking.
 *      The badge is a label — it must scream legibility at any size.
 *   4. NO DECORATIVE BORDERS: Borders only via background color / filled state.
 *      Ghost border (outline-variant at 15%) only for the 'outline' variant.
 */
const badgeVariants = cva(
    // Base: pill shape, dense Bauhaus label typography
    'inline-flex items-center px-3 py-1 text-[9px] font-black uppercase tracking-[0.2em] leading-none whitespace-nowrap rounded-full select-none transition-colors',
    {
        variants: {
            variant: {
                // DEFAULT — neutral, contained chip
                default:     'bg-surface-container-high text-on-surface',

                // SELECTED — Secondary container (Bauhaus Blue accent for "active/selected")
                selected:    'bg-secondary-container text-on-secondary-container',

                // PRIMARY — Red filled (high-signal, action or critical state)
                primary:     'bg-primary text-primary-foreground',

                // SECONDARY — Blue filled (structure, informational)
                secondary:   'bg-secondary text-secondary-foreground',

                // WARNING — Yellow filled (system attention)
                warning:     'bg-tertiary text-tertiary-foreground',

                // DESTRUCTIVE — Error/danger signal
                destructive: 'bg-destructive text-destructive-foreground',

                // OUTLINE — Ghost containment (minimal presence)
                outline:     'bg-transparent border-ghost text-on-surface hover:bg-surface-container',

                // GHOST — Pure label, no chrome (Bauhaus restraint)
                ghost:       'bg-transparent text-on-surface-variant',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    }
)

interface Props {
    variant?: VariantProps<typeof badgeVariants>['variant']
}

defineProps<Props>()
</script>

<template>
    <div :class="badgeVariants({ variant })">
        <slot />
    </div>
</template>
