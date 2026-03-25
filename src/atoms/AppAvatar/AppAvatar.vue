<script setup lang="ts">
import {
    AvatarFallback,
    AvatarImage,
    AvatarRoot,
} from 'radix-vue'

/**
 * AppAvatar — Bauhaus Identity Object
 *
 * Principles:
 *   1. GRAYSCALE DEFAULT: Avatar starts desaturated (grayscale filter).
 *      On hover, full color bursts through. This is the Bauhaus concept of
 *      "restraint that rewards attention." The color is earned, not given.
 *   2. GEOMETRIC SHAPE: Square crop, no rounded corners by default (sharp geometry).
 *      Optional: round variant for contexts requiring softness (Bento mode).
 *   3. GHOST RING: A 2px ring in primary-fixed (soft pink) on hover provides
 *      subtle identity emphasis without a hard stroke.
 *   4. FALLBACK: Uppercase, italic, font-black — the Bauhaus typographic mark.
 */
interface Props {
    src?: string
    alt?: string
    fallback: string
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
    shape?: 'square' | 'round' | 'bento'  // square=sharp, round=pill, bento=xl-radius
    color?: 'default' | 'primary' | 'secondary' | 'tertiary' | 'dark'
}

const props = withDefaults(defineProps<Props>(), {
    size:  'md',
    shape: 'square',
    color: 'dark',
})

const sizeMap: Record<string, string> = {
    xs: 'h-6  w-6  text-[7px]',
    sm: 'h-8  w-8  text-[8px]',
    md: 'h-10 w-10 text-[10px]',
    lg: 'h-14 w-14 text-[13px]',
    xl: 'h-20 w-20 text-[18px]',
}

const shapeMap: Record<string, string> = {
    square: 'rounded-none',                         // Industrial — zero tolerance
    round:  'rounded-full',                         // Pill — full circle
    bento:  'rounded-[var(--radius-bento)]',        // Bento — the signature curve
}

const colorMap: Record<string, string> = {
    default:   'bg-surface-container-high text-on-surface',
    primary:   'bg-primary    text-primary-foreground',
    secondary: 'bg-secondary  text-secondary-foreground',
    tertiary:  'bg-tertiary   text-tertiary-foreground',
    dark:      'bg-[#1a1a1a]  text-white',
}
</script>

<template>
    <AvatarRoot
        :class="[
            'relative inline-flex shrink-0 overflow-hidden',
            'select-none items-center justify-center',
            // Bauhaus grayscale-to-color transition
            'grayscale hover:grayscale-0',
            // Ghost ring on hover — subtle identity emphasis
            'ring-1 ring-transparent hover:ring-primary-fixed/60',
            'transition-all duration-300 ease-out cursor-pointer',
            sizeMap[size],
            shapeMap[shape],
            colorMap[color],
        ]"
    >
        <AvatarImage
            v-if="src"
            class="aspect-square h-full w-full object-cover"
            :src="src"
            :alt="alt"
        />
        <!-- Fallback: uppercase, italic, black-weight — Bauhaus typographic mark -->
        <AvatarFallback
            class="flex h-full w-full items-center justify-center font-black uppercase tracking-widest italic"
            :delayMs="600"
        >
            {{ fallback }}
        </AvatarFallback>
    </AvatarRoot>
</template>
