<script setup lang="ts">
import { computed, useId } from 'vue'
import { cn } from '@/shared/lib/utils'

/**
 * AppInput — Bauhaus-Bento Input Field
 *
 * Principles applied:
 *   1. FILLED SURFACE: Uses surface-container-high as background — no border.
 *   2. FOCUS GHOST BORDER: On focus, a 2px ghost border using `secondary` (Blue)
 *   3. BAUHAUS LABEL: Labels are label-sm, ALL CAPS, with 0.1rem letter-spacing.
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
    class?: string | Record<string, boolean> | (string | Record<string, boolean>)[];
}

const props = withDefaults(defineProps<AppInputProps>(), {
    type: 'text',
    disabled: false,
})

const emit = defineEmits<{
    'update:modelValue': [value: string]
}>()

const baseId = useId()
const inputId = `${baseId}-input`
const hintId = `${baseId}-hint`
const errorId = `${baseId}-error`

const ariaDescribedby = computed(() => {
    if (props.error) return errorId
    if (props.hint) return hintId
    return undefined
})
</script>

<template>
    <div :class="cn('flex flex-col gap-2 w-full', props.class)">
        <label
            v-if="label"
            :for="inputId"
            class="text-[10px] font-black uppercase tracking-[0.1rem] text-on-surface-variant"
        >
            {{ label }}
        </label>

        <input
            :id="inputId"
            :type="type"
            :placeholder="placeholder"
            :value="modelValue"
            :disabled="disabled"
            :aria-describedby="ariaDescribedby"
            :aria-invalid="!!error"
            @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
            :class="cn(
                'w-full bg-surface-container-high px-4 py-3',
                'text-sm font-medium text-on-surface uppercase tracking-wide',
                'placeholder:text-on-surface-variant/40 placeholder:normal-case placeholder:tracking-normal',
                'rounded-[var(--radius-md)] outline-none transition-all duration-200',
                'focus:ring-2 focus:ring-secondary/40 focus:bg-surface-container-lowest',
                'disabled:opacity-40 disabled:cursor-not-allowed',
                error && 'bg-error-container/20 ring-2 ring-destructive/50 shadow-[0_4px_16px_rgba(186,26,26,0.12)]'
            )"
        />

        <span
            v-if="hint && !error"
            :id="hintId"
            class="text-[10px] font-medium uppercase tracking-widest text-on-surface-variant/60"
        >
            {{ hint }}
        </span>

        <span
            v-if="error"
            :id="errorId"
            class="text-[10px] font-black uppercase tracking-widest text-destructive italic"
        >
            {{ error }}
        </span>
    </div>
</template>
