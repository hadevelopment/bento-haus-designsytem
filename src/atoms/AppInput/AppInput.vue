<script setup lang="ts">
import { useId, computed, useAttrs, type Component } from 'vue'
import { cn } from '@/shared/lib/utils'

/**
 * AppInput — Bauhaus-Bento Input Field
 */
defineOptions({
    inheritAttrs: false,
})

interface AppInputProps {
    modelValue?: string
    placeholder?: string
    type?: string
    label?: string
    hint?: string
    error?: string
    disabled?: boolean
    leftIcon?: Component
}

const props = withDefaults(defineProps<AppInputProps>(), {
    type: 'text',
    disabled: false,
})

const emit = defineEmits<{
    'update:modelValue': [value: string]
}>()

const attrs = useAttrs()
const inputId = useId()
const hintId = useId()
const errorId = useId()

const inputAttrs = computed(() => {
    const { class: _class, style: _style, ...rest } = attrs
    return rest
})
</script>

<template>
    <div :class="cn('flex flex-col gap-2 w-full', $attrs.class as string)" :style="$attrs.style as any">
        <label
            v-if="label"
            :for="inputId"
            class="text-[10px] font-black uppercase tracking-[0.1rem] text-on-surface-variant"
        >
            {{ label }}
        </label>

        <div class="relative w-full group">
            <div
                v-if="leftIcon"
                class="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/40 group-focus-within:text-secondary/60 transition-colors pointer-events-none"
            >
                <component :is="leftIcon" :size="18" />
            </div>

            <input
                :id="inputId"
                v-bind="inputAttrs"
                :type="type"
                :placeholder="placeholder"
                :value="modelValue"
                :disabled="disabled"
                :aria-describedby="error ? errorId : hint ? hintId : undefined"
                :aria-invalid="!!error"
                @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
                :class="
                    cn(
                        'w-full bg-surface-container-high px-4 py-3',
                        'text-sm font-medium text-on-surface uppercase tracking-wide',
                        'placeholder:text-on-surface-variant/40 placeholder:normal-case placeholder:tracking-normal',
                        'rounded-[var(--radius-md)]',
                        'outline-none border-0',
                        'focus:ring-2 focus:ring-secondary/40 focus:bg-surface-container-lowest',
                        'transition-all duration-200',
                        'disabled:opacity-40 disabled:cursor-not-allowed',
                        leftIcon && 'pl-11',
                        error &&
                            'bg-error-container/20 ring-2 ring-destructive/50 shadow-[0_4px_16px_rgba(186,26,26,0.12)]'
                    )
                "
            />
        </div>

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
