<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { Loader2 } from 'lucide-vue-next'
import { cn } from '@/shared/lib/utils'

import { buttonVariants, type AppButtonProps } from './AppButton.types'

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
        :to="to"
        :href="href"
        :class="buttonClasses"
        :disabled="disabled || loading"
        :aria-busy="loading"
    >
        <Loader2 v-if="loading" class="w-4 h-4 animate-spin" aria-hidden="true" />
        <component :is="leftIcon" v-if="leftIcon && !loading" class="w-4 h-4" aria-hidden="true" />
        <slot />
        <component :is="rightIcon" v-if="rightIcon && !loading" class="w-4 h-4" aria-hidden="true" />
    </component>
</template>

<style scoped>
/* Keeping some basic styles for the component's internal elements if needed */
</style>