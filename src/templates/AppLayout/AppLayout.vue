<script setup lang="ts">
import { cn } from '@/shared/lib/utils'

/**
 * AppLayout — The Bauhaus-Bento Canvas
 *
 * The outermost structural container. Applies "The Silence" — the radical
 * negative space that gives content its voice.
 *
 * Surface layer:
 *   The layout always sits on `surface` (#fcf9f8), the base paper tone.
 *   Sections inside use `surface-container-low` / `surface-container` to
 *   create depth without explicit borders.
 *
 * Header:
 *   Uses glassmorphism — the "Stacked Glass" elevated layer floating above
 *   the surface. No border, just depth through translucency.
 *
 * "The Silence" spacing:
 *   Think in multiples of 24. Section gaps are at least 48px (gap-12).
 *   Major section separations use 88px+ (gap-22 or gap-24).
 */
interface AppLayoutProps {
    class?:    string;
    bento?:    boolean;   // Enables "The Silence" gap between sections (default: true)
    glass?:    boolean;   // Header uses glassmorphism (default: true)
    contained?: boolean;  // Constrains content to max-w-[1440px] (default: true)
}

const props = withDefaults(defineProps<AppLayoutProps>(), {
    bento:     true,
    glass:     true,
    contained: true,
})
</script>

<template>
    <!-- Base surface — the gallery floor -->
    <div
        :class="cn(
            'min-h-screen bg-surface text-on-surface',
            $props.class
        )"
    >
        <!-- Glassmorphism Header — floats above the surface -->
        <header
            v-if="$slots.header"
            :class="cn(
                'sticky top-0 z-50 w-full',
                'px-6 md:px-12 lg:px-16 py-4',
                glass ? 'glass' : 'bg-surface-container-lowest',
                'border-b border-ghost',
                'flex items-center justify-between'
            )"
        >
            <slot name="header" />
        </header>

        <!-- Main canvas — "The Silence" lives here -->
        <main
            :class="cn(
                'w-full px-6 md:px-12 lg:px-16',
                'py-12 md:py-16 lg:py-24',
            )"
        >
            <div
                :class="cn(
                    'w-full mx-auto',
                    contained && 'max-w-[1440px]',
                    bento && 'flex flex-col gap-16 md:gap-24'
                )"
            >
                <slot />
            </div>
        </main>

        <!-- Footer — grounded, architectural -->
        <footer
            v-if="$slots.footer"
            class="w-full border-t border-ghost px-6 md:px-12 lg:px-16 py-12 bg-surface-container-low"
        >
            <div :class="cn('w-full mx-auto', contained && 'max-w-[1440px]')">
                <slot name="footer" />
            </div>
        </footer>
    </div>
</template>
