<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { cn } from '@/shared/lib/utils'
import { Loader2 } from 'lucide-vue-next'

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
    }), (props as any).class)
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
        <Loader2 v-if="loading" class="loading-spinner animate-spin" :size="16" aria-hidden="true" />
        <component :is="leftIcon" v-if="leftIcon && !loading" class="icon-left" />
        <slot />
        <component :is="rightIcon" v-if="rightIcon" class="icon-right" />
    </component>
</template>

<style scoped>
/* Keeping some basic styles for the component's internal elements if needed */
.loading-spinner {
    margin-right: 0.5rem;
    flex-shrink: 0;
}
.icon-left {
    margin-right: 0.5rem;
}
.icon-right {
    margin-left: 0.5rem;
}
</style>