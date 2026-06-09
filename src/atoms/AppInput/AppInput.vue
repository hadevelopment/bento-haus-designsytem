<script setup lang="ts">
import { type Component, useId } from 'vue'
import { cn } from '@/shared/lib/utils'

defineOptions({ inheritAttrs: false })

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

const props = withDefaults(defineProps<AppInputProps>(), {
    type: 'text',
    disabled: false,
})

const emit = defineEmits<{
    'update:modelValue': [value: string]
}>()

const inputId = useId()
const descriptionId = `${inputId}-description`
</script>

<template>
    <div :class="cn('group flex flex-col gap-2 w-full', props.class)">
        <label
            v-if="label"
            :for="inputId"
            class="text-[10px] font-black uppercase tracking-[0.1rem] text-on-surface-variant"
        >
            {{ label }}
        </label>

        <div class="relative w-full">
            <component
                :is="leftIcon"
                v-if="leftIcon"
                class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant/40 pointer-events-none transition-colors group-focus-within:text-secondary/60"
                aria-hidden="true"
            />

            <input
                v-bind="$attrs"
                :id="inputId"
                :type="type"
                :placeholder="placeholder"
                :value="modelValue"
                :disabled="disabled"
                :aria-invalid="!!error"
                :aria-describedby="(error || hint) ? descriptionId : undefined"
                @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
                :class="cn(
                    'w-full bg-surface-container-high py-3',
                    'text-sm font-medium text-on-surface uppercase tracking-wide',
                    'placeholder:text-on-surface-variant/40 placeholder:normal-case placeholder:tracking-normal',
                    'rounded-[var(--radius-md)]',
                    'outline-none transition-all duration-200',
                    'focus:ring-2 focus:ring-secondary/40 focus:bg-surface-container-lowest',
                    'disabled:opacity-40 disabled:cursor-not-allowed',
                    leftIcon ? 'pl-10' : 'pl-4',
                    rightIcon ? 'pr-10' : 'pr-4',
                    error && 'bg-error-container/20 ring-2 ring-destructive/50 shadow-[0_4px_16px_rgba(186,26,26,0.12)]'
                )"
            />

            <component
                :is="rightIcon"
                v-if="rightIcon"
                class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant/40 pointer-events-none transition-colors group-focus-within:text-secondary/60"
                aria-hidden="true"
            />
        </div>

        <span
            v-if="error || hint"
            :id="descriptionId"
            :class="cn(
                'text-[10px] uppercase tracking-widest',
                error ? 'font-black text-destructive italic' : 'font-medium text-on-surface-variant/60'
            )"
        >
            {{ error || hint }}
        </span>
    </div>
</template>
