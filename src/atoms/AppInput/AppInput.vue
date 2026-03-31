<script setup lang="ts">
import { computed, useId, type Component } from 'vue'
import { cn } from '@/shared/lib/utils'

/**
 * AppInput — Bauhaus-Bento Input Field
 *
 * Principles applied:
 *   1. FILLED SURFACE: Uses surface-container-high as background — no border.
 *      "The boundary is defined by the tonal difference, not a line."
 *   2. FOCUS GHOST BORDER: On focus, a 2px ghost border using `secondary` (Blue)
 *      at 40% opacity appears. This is the only moment a "line" is permissible.
 *   3. BAUHAUS LABEL: Labels are label-sm, ALL CAPS, with 0.1rem letter-spacing.
 *      This is the Bauhaus editorial typographic identity.
 *   4. ERROR STATE: Filled with destructive tint + ambient red shadow.
 */
interface AppInputProps {
    modelValue?: string;
    placeholder?: string;
    type?: string;
    label?: string;
    hint?: string;
    error?: string;
    disabled?: boolean;
    class?: string | string[] | Record<string, boolean>;
    leftIcon?: Component;
}

defineOptions({
    inheritAttrs: false
})

const props = withDefaults(defineProps<AppInputProps>(), {
    type: 'text',
    disabled: false,
})

const emit = defineEmits<{
    'update:modelValue': [value: string]
}>()

const inputId = useId()
const hintId = useId()
const errorId = useId()

const ariaDescribedBy = computed(() => {
    const ids = []
    if (props.hint && !props.error) ids.push(hintId)
    if (props.error) ids.push(errorId)
    return ids.length > 0 ? ids.join(' ') : undefined
})
</script>

<template>
    <div :class="cn('flex flex-col gap-2 w-full', props.class)">

        <!-- Bauhaus Label: uppercase, tracked, architectural -->
        <label
            v-if="label"
            :for="inputId"
            class="text-[10px] font-black uppercase tracking-[0.1rem] text-on-surface-variant cursor-pointer"
        >
            {{ label }}
        </label>

        <!-- Input Container (for icon positioning if needed in future) -->
        <div class="relative w-full">
            <component
                :is="leftIcon"
                v-if="leftIcon"
                class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant/60 pointer-events-none"
            />

            <!-- Input: filled surface, no borders, ghost focus ring -->
            <input
                v-bind="$attrs"
                :id="inputId"
                :type="type"
                :placeholder="placeholder"
                :value="modelValue"
                :disabled="disabled"
                :aria-describedby="ariaDescribedBy"
                :aria-invalid="!!error"
                @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
                :class="cn(
                    'w-full bg-surface-container-high py-3',
                    leftIcon ? 'pl-12 pr-4' : 'px-4',
                    'text-sm font-medium text-on-surface uppercase tracking-wide',
                    'placeholder:text-on-surface-variant/40 placeholder:normal-case placeholder:tracking-normal',
                    'rounded-[var(--radius-md)]',
                    'outline-none',
                    'focus:ring-2 focus:ring-secondary/40 focus:bg-surface-container-lowest',
                    'transition-all duration-200',
                    'disabled:opacity-40 disabled:cursor-not-allowed',
                    error && 'bg-error-container/20 ring-2 ring-destructive/50 shadow-[0_4px_16px_rgba(186,26,26,0.12)]'
                )"
            />
        </div>

        <!-- Hint text — muted, functional -->
        <span
            v-if="hint && !error"
            :id="hintId"
            class="text-[10px] font-medium uppercase tracking-widest text-on-surface-variant/60"
        >
            {{ hint }}
        </span>

        <!-- Error: Bauhaus Red, italic, definitive -->
        <span
            v-if="error"
            :id="errorId"
            class="text-[10px] font-black uppercase tracking-widest text-destructive italic"
        >
            {{ error }}
        </span>

    </div>
</template>
