import { cva, type VariantProps } from 'class-variance-authority'

/**
 * AppButton Variants — Bauhaus-Bento Principle
 *
 * Intents map to the Bauhaus color hierarchy:
 *   primary   → Red  gradient (#E63946 → #c92134) — "lit-from-within" CTA
 *   secondary → Blue (#0055FF) — structural/functional actions
 *   tertiary  → No background — label-only ghost, Bauhaus restraint
 *   warning   → Yellow (#FFB703) — system information, attention
 *   danger    → Destructive red — high-risk actions
 *   outline   → Ghost border — secondary functional level
 *   ghost     → No chrome — ambient hover only
 *
 * Sizes:
 *   sm / md / lg / icon — all use rounded-md (0.75rem) intentionally.
 *   This is NOT arbitrary softness — it's the "intentional softness" of
 *   the Bauhaus-Bento system. Sharp (0) is reserved for raw grid elements.
 *
 * Do NOT use colors outside the Triad (R/B/Y). No greens. No purples.
 */
export const buttonVariants = cva(
    // Base: dense uppercase, geometric Bauhaus lettering
    [
        'inline-flex items-center justify-center gap-2',
        'text-[11px] font-black uppercase tracking-[0.12em]',
        'transition-all duration-200 ease-out',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        'disabled:opacity-40 disabled:pointer-events-none',
        'select-none whitespace-nowrap',
    ].join(' '),
    {
        variants: {
            intent: {
                // PRIMARY — Bauhaus Red gradient. The "lit-from-within" professional polish.
                // On hover: deepen + ambient glow. Active: micro-scale feedback.
                primary: [
                    'gradient-primary text-white',
                    'hover:opacity-90 hover:shadow-[0_8px_24px_rgba(230,57,70,0.35)]',
                    'active:scale-[0.98]',
                ].join(' '),

                // SECONDARY — Bauhaus Blue. Structural, functional. Second-level CTA.
                secondary: [
                    'bg-secondary text-secondary-foreground',
                    'hover:bg-secondary/90 hover:shadow-[0_8px_24px_rgba(0,85,255,0.25)]',
                    'active:scale-[0.98]',
                ].join(' '),

                // TERTIARY — Pure label. Maximum restraint. "Kill the decorative."
                tertiary: [
                    'bg-transparent text-primary font-black',
                    'hover:bg-surface-container',
                    'active:bg-surface-container-high',
                ].join(' '),

                // OUTLINE — Ghost border containment. Functional, not decorative.
                outline: [
                    'bg-transparent border-ghost text-on-surface',
                    'hover:bg-surface-container hover:border-outline-variant/60',
                ].join(' '),

                // GHOST — Invisible chrome. Hover-only presence.
                ghost: [
                    'bg-transparent text-on-surface-variant',
                    'hover:bg-surface-container hover:text-on-surface',
                ].join(' '),

                // DANGER — Destructive. Unmistakable. Not the primary Bauhaus red.
                danger: [
                    'bg-destructive text-destructive-foreground',
                    'hover:bg-destructive/90 hover:shadow-[0_8px_24px_rgba(186,26,26,0.3)]',
                    'active:scale-[0.98]',
                ].join(' '),

                // WARNING — Bauhaus Yellow. System attention. Information.
                warning: [
                    'bg-tertiary text-tertiary-foreground',
                    'hover:bg-tertiary/90',
                    'active:scale-[0.98]',
                ].join(' '),

                // SUCCESS — Confirmation state.
                success: [
                    'bg-success text-success-foreground',
                    'hover:bg-success/90',
                    'active:scale-[0.98]',
                ].join(' '),

                // INFO — Secondary / Blue alias for informational flows.
                info: [
                    'bg-info text-info-foreground',
                    'hover:bg-info/90 hover:shadow-[0_8px_24px_rgba(0,85,255,0.25)]',
                    'active:scale-[0.98]',
                ].join(' '),
            },
            size: {
                // Sizes use --radius-md (0.75rem): the "intentional softness" tier.
                sm:   'h-8  px-4 text-[10px] rounded-[var(--radius-md)]',
                md:   'h-10 px-6 text-[11px] rounded-[var(--radius-md)]',
                lg:   'h-12 px-8 text-[12px] rounded-[var(--radius-md)]',
                icon: 'h-10 w-10          rounded-[var(--radius-md)]',
            },
        },
        defaultVariants: {
            intent:  'primary',
            size:    'md',
        },
    }
)

export type ButtonIntent = VariantProps<typeof buttonVariants>['intent']
export type ButtonSize   = VariantProps<typeof buttonVariants>['size']

import type { Component } from 'vue'

import type { HTMLAttributes } from 'vue'

export interface AppButtonProps {
    intent?:    ButtonIntent;
    size?:      ButtonSize;
    to?:        string | object;   // Vue Router navigation
    href?:      string;            // External link
    loading?:   boolean;           // Loading state
    disabled?:  boolean;           // Disabled state
    leftIcon?:  Component;         // Lucide / any component icon
    rightIcon?: Component;         // Lucide / any component icon
    class?:     HTMLAttributes['class'];
    style?:     HTMLAttributes['style'];
}