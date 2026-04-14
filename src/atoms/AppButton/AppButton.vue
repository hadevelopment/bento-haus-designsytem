<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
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
    }), (props as unknown as { class?: string }).class)
})
</script>


<template>
    <component
        :is="to ? RouterLink : href ? 'a' : 'button'"
        :to="to"
        :href="href"
        :class="buttonClasses"
        :disabled="disabled || loading"
    >
        <span v-if="loading" class="loading-spinner">...</span>
        <component :is="leftIcon" v-if="leftIcon && !loading" class="icon-left" />
        <slot />
        <component :is="rightIcon" v-if="rightIcon" class="icon-right" />
    </component>
</template>

<style scoped>
/* Keeping some basic styles for the component's internal elements if needed */
.loading-spinner {
    margin-right: 0.5rem;
}
.icon-left {
    margin-right: 0.5rem;
}
.icon-right {
    margin-left: 0.5rem;
}
</style>