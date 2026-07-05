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
 *   5. ICON SYNERGY: Icons are hidden from screen readers and positioned
 *      within the tonal boundary, maintaining geometric balance.
 */
interface AppInputProps {
    modelValue?: string;
    placeholder?: string;
    type?: string;
    label?: string;
    hint?: string;
    error?: string;
    disabled?: boolean;
    class?: any;
    leftIcon?: Component;
    rightIcon?: Component;
}

defineOptions({
    inheritAttrs: false,
})

withDefaults(defineProps<AppInputProps>(), {
    type: 'text',
    disabled: false,
})

const emit = defineEmits<{
    'update:modelValue': [value: string]
}>()

const inputId = useId()
const descriptionId = useId()
</script>

<template>
    <div
        :class="cn('flex flex-col gap-2 w-full group', $props.class)"
        :style="$attrs.style as any"
    >
        <!-- Bauhaus Label: uppercase, tracked, architectural -->
        <label
            v-if="label"
            :for="inputId"
            class="text-[10px] font-black uppercase tracking-[0.1rem] text-on-surface-variant cursor-pointer"
        >
            {{ label }}
        </label>

        <div class="relative w-full">
            <!-- Left Icon -->
            <component
                :is="leftIcon"
                v-if="leftIcon"
                class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant/60 pointer-events-none group-focus-within:text-secondary transition-colors"
                aria-hidden="true"
            />

            <!-- Input: filled surface, no borders, ghost focus ring -->
            <input
                :id="inputId"
                :type="type"
                :placeholder="placeholder"
                :value="modelValue"
                :disabled="disabled"
                v-bind="{ ...$attrs, class: undefined, style: undefined }"
                :aria-describedby="hint || error ? descriptionId : undefined"
                :aria-invalid="!!error"
                @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
                :class="
                    cn(
                        'w-full bg-surface-container-high py-3 pl-4 pr-4',
                        'text-sm font-medium text-on-surface uppercase tracking-wide',
                        'placeholder:text-on-surface-variant/40 placeholder:normal-case placeholder:tracking-normal',
                        'rounded-[var(--radius-md)]',
                        'outline-none',
                        'focus:ring-2 focus:ring-secondary/40 focus:bg-surface-container-lowest',
                        'transition-all duration-200',
                        'disabled:opacity-40 disabled:cursor-not-allowed',
                        leftIcon && 'pl-10',
                        rightIcon && 'pr-10',
                        error &&
                            'bg-error-container/20 ring-2 ring-destructive/50 shadow-[0_4px_16px_rgba(186,26,26,0.12)]',
                    )
                "
            />

            <!-- Right Icon -->
            <component
                :is="rightIcon"
                v-if="rightIcon"
                class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant/60 pointer-events-none group-focus-within:text-secondary transition-colors"
                aria-hidden="true"
            />
        </div>

        <!-- Hint text — muted, functional -->
        <span
            v-if="hint && !error"
            :id="descriptionId"
            class="text-[10px] font-medium uppercase tracking-widest text-on-surface-variant/60"
        >
            {{ hint }}
        </span>

        <!-- Error: Bauhaus Red, italic, definitive -->
        <span
            v-if="error"
            :id="descriptionId"
            class="text-[10px] font-black uppercase tracking-widest text-destructive italic"
        >
            {{ error }}
        </span>
    </div>
</template>
