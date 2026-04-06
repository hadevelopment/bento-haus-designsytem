<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { Loader2 } from 'lucide-vue-next'
import { cn } from '@/shared/lib/utils'

import { buttonVariants, type AppButtonProps } from './AppButton.types'

const props = withDefaults(defineProps<AppButtonProps & { class?: string | Record<string, boolean> | (string | Record<string, boolean>)[] }>(), {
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
        :to="to"
        :href="href"
        :class="buttonClasses"
        :disabled="disabled || loading"
        :aria-busy="loading"
    >
        <Loader2 v-if="loading" class="h-4 w-4 animate-spin" />
        <component :is="leftIcon" v-if="leftIcon && !loading" />
        <slot />
        <component :is="rightIcon" v-if="rightIcon && !loading" />
    </component>
</template>