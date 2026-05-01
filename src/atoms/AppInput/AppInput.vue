<script setup lang="ts">
import { useId, type Component } from 'vue'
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
    leftIcon?: Component;
    rightIcon?: Component;
    class?: string | Record<string, boolean> | (string | Record<string, boolean>)[];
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

const id = useId()
const inputId = `${id}-input`
const labelId = `${id}-label`
const hintId = `${id}-hint`
const errorId = `${id}-error`

const ariaDescribedBy = [
    props.error ? errorId : null,
    props.hint && !props.error ? hintId : null,
].filter(Boolean).join(' ') || undefined
</script>

<template>
    <div :class="cn('flex flex-col gap-2 w-full relative', props.class)">

        <!-- Bauhaus Label: uppercase, tracked, architectural -->
        <label
            v-if="label"
            :id="labelId"
            :for="inputId"
            class="text-[10px] font-black uppercase tracking-[0.1rem] text-on-surface-variant"
        >
            {{ label }}
        </label>

        <div class="relative w-full group">
            <!-- Left Icon -->
            <div
                v-if="leftIcon"
                class="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none z-10"
            >
                <component
                    :is="leftIcon"
                    class="w-4 h-4 text-on-surface-variant/50 group-focus-within:text-secondary transition-colors"
                />
            </div>

            <!-- Input: filled surface, no borders, ghost focus ring -->
            <input
                v-bind="$attrs"
                :id="inputId"
                :type="type"
                :placeholder="placeholder"
                :value="modelValue"
                :disabled="disabled"
                :aria-invalid="!!error"
                :aria-describedby="ariaDescribedBy"
                :aria-labelledby="label ? labelId : undefined"
                @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
                :class="cn(
                    'w-full bg-surface-container-high py-3',
                    'text-sm font-medium text-on-surface uppercase tracking-wide',
                    'placeholder:text-on-surface-variant/40 placeholder:normal-case placeholder:tracking-normal',
                    'rounded-[var(--radius-md)]',
                    'outline-none',
                    'focus:ring-2 focus:ring-secondary/40 focus:bg-surface-container-lowest',
                    'transition-all duration-200',
                    'disabled:opacity-40 disabled:cursor-not-allowed',
                    leftIcon ? 'pl-10' : 'pl-4',
                    rightIcon ? 'pr-10' : 'pr-4',
                    error && 'bg-error-container/20 ring-2 ring-destructive/50 shadow-[0_4px_16px_rgba(186,26,26,0.12)]'
                )"
            />

            <!-- Right Icon -->
            <div
                v-if="rightIcon"
                class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none z-10"
            >
                <component
                    :is="rightIcon"
                    class="w-4 h-4 text-on-surface-variant/50 group-focus-within:text-secondary transition-colors"
                />
            </div>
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
