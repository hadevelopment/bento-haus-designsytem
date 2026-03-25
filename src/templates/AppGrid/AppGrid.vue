<script setup lang="ts">
import { cn } from '@/shared/lib/utils'

/**
 * AppGrid — The Bauhaus-Bento Modular Compositor
 *
 * The grid is the law. Every composition starts here.
 *
 * Principles:
 *   1. EMBRACE ASYMMETRY: Let cards span different column widths.
 *      A 4-col grid with one card spanning 3 and one spanning 1 creates
 *      the "uneven balance" that defines premium Bauhaus-Bento design.
 *   2. "THE SILENCE" GAP: Prefer gap-6 (24px) for dense layouts, gap-8 (32px)
 *      for editorial or high-impact compositions.
 *   3. COLS AS RHYTHM: 4 is the base rhythm. 6 for complex dashboards.
 *      12 for fine-grained control. Never just use 3 cols — it's too symmetric.
 */
interface AppGridProps {
    cols?:  1 | 2 | 3 | 4 | 5 | 6 | 12;
    gap?:   2 | 4 | 6 | 8 | 10 | 12 | 16;
    class?: string;
}

const props = withDefaults(defineProps<AppGridProps>(), {
    cols: 4,
    gap:  6,
})

// Static maps ensure Tailwind includes these classes in the build
const colsMap: Record<number, string> = {
    1:  'grid-cols-1',
    2:  'grid-cols-1 md:grid-cols-2',
    3:  'grid-cols-1 md:grid-cols-3',
    4:  'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    5:  'grid-cols-1 md:grid-cols-2 lg:grid-cols-5',
    6:  'grid-cols-2 md:grid-cols-3 lg:grid-cols-6',
    12: 'grid-cols-3 md:grid-cols-6 lg:grid-cols-12',
}

const gapMap: Record<number, string> = {
    2:  'gap-2',
    4:  'gap-4',
    6:  'gap-6',
    8:  'gap-8',
    10: 'gap-10',
    12: 'gap-12',
    16: 'gap-16',
}
</script>

<template>
    <div
        :class="cn(
            'grid w-full',
            colsMap[props.cols] || 'grid-cols-4',
            gapMap[props.gap]  || 'gap-6',
            props.class
        )"
    >
        <slot />
    </div>
</template>
