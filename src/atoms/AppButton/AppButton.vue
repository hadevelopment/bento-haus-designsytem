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
        :aria-busy="loading ? 'true' : undefined"
    >
        <Loader2 v-if="loading" class="animate-spin h-[1.2em] w-[1.2em]" />
        <component :is="leftIcon" v-if="leftIcon && !loading" class="h-[1.2em] w-[1.2em]" />
        <slot />
        <component :is="rightIcon" v-if="rightIcon && !loading" class="h-[1.2em] w-[1.2em]" />
    </component>
</template>

<style scoped>
/* Scoped styles removed in favor of Tailwind and gap utility */
</style>