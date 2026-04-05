<script setup lang="ts">
import { useId, type Component, computed } from 'vue'
import { cn } from '@/shared/lib/utils'

defineOptions({ inheritAttrs: false })
type ClassProp = string | Record<string, boolean> | (string | Record<string, boolean>)[];
interface Props {
    modelValue?: string; placeholder?: string; type?: string; label?: string;
    hint?: string; error?: string; disabled?: boolean; leftIcon?: Component;
    rightIcon?: Component; class?: ClassProp;
}
const props = withDefaults(defineProps<Props>(), { type: 'text', disabled: false })
const emit = defineEmits<{ 'update:modelValue': [v: string] }>()
const [id, hId, eId] = [useId(), useId(), useId()]
const ariaDescribedBy = computed(() => [props.error ? eId : null, props.hint && !props.error ? hId : null].filter(Boolean).join(' ') || undefined)
</script>

<template>
    <div :class="cn('flex flex-col gap-2 w-full', props.class)">
        <label v-if="label" :for="id" class="text-[10px] font-black uppercase tracking-[0.1rem] text-on-surface-variant">{{ label }}</label>
        <div class="relative w-full">
            <div v-if="leftIcon" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant/50 pointer-events-none z-10">
                <component :is="leftIcon" class="w-full h-full" />
            </div>
            <input v-bind="$attrs" :id="id" :type="type" :placeholder="placeholder" :value="modelValue" :disabled="disabled" :aria-invalid="!!error" :aria-describedby="ariaDescribedBy"
                @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
                :class="cn(
                    'w-full bg-surface-container-high py-3 text-sm font-medium text-on-surface uppercase tracking-wide placeholder:text-on-surface-variant/40 placeholder:normal-case placeholder:tracking-normal rounded-[var(--radius-md)] outline-none focus:ring-2 focus:ring-secondary/40 focus:bg-surface-container-lowest transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed',
                    leftIcon ? 'pl-10' : 'pl-4', rightIcon ? 'pr-10' : 'pr-4',
                    error && 'bg-error-container/20 ring-2 ring-destructive/50 shadow-[0_4px_16px_rgba(186,26,26,0.12)]'
                )" />
            <div v-if="rightIcon" class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant/50 pointer-events-none z-10">
                <component :is="rightIcon" class="w-full h-full" />
            </div>
        </div>
        <span v-if="hint && !error" :id="hId" class="text-[10px] font-medium uppercase tracking-widest text-on-surface-variant/60">{{ hint }}</span>
        <span v-if="error" :id="eId" class="text-[10px] font-black uppercase tracking-widest text-destructive italic">{{ error }}</span>
    </div>
</template>
