<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { cn } from '@/shared/lib/utils'
import { Loader2 } from 'lucide-vue-next'

import { buttonVariants, type AppButtonProps } from './AppButton.types'

defineOptions({
    inheritAttrs: false
})

const props = withDefaults(defineProps<AppButtonProps>(), {
    intent: 'primary',
    size: 'md',
    loading: false,
    disabled: false
})

const buttonClasses = computed(() => {
    return cn(buttonVariants({ 
        intent: props.intent, 
        size: props.size 
    }), props.class)
})
</script>


<template>
    <component
        :is="to ? RouterLink : href ? 'a' : 'button'"
        v-bind="$attrs"
        :to="to"
        :href="href"
        :class="buttonClasses"
        :style="style"
        :disabled="disabled || loading"
        :aria-busy="loading ? 'true' : undefined"
        :aria-live="loading ? 'polite' : undefined"
    >
        <Loader2 v-if="loading" class="animate-spin h-[1.2em] w-[1.2em]" aria-hidden="true" />
        <component
            :is="leftIcon"
            v-if="leftIcon && !loading"
            class="h-[1.2em] w-[1.2em]"
            aria-hidden="true"
        />
        <slot />
        <component
            :is="rightIcon"
            v-if="rightIcon && !loading"
            class="h-[1.2em] w-[1.2em]"
            aria-hidden="true"
        />
    </component>
</template>