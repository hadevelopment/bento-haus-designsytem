<script setup lang="ts">
import {
  DropdownMenuRoot,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuArrow,
} from 'radix-vue'
import { cn } from '@/shared/lib/utils'
import { MoreHorizontal, ChevronRight } from 'lucide-vue-next'

interface AppDropdownProps {
  label?: string
  items: Array<{
    label: string
    value?: string
    icon?: any
    variant?: 'default' | 'danger'
    onClick?: () => void
  }>
}

const props = defineProps<AppDropdownProps>()
</script>

<template>
  <DropdownMenuRoot>
    <DropdownMenuTrigger
      class="border-2 border-primary p-2 flex items-center justify-center hover:bg-[#FFD200] transition-colors"
      aria-label="Customise options"
    >
      <slot name="trigger">
        <MoreHorizontal class="w-4 h-4" />
      </slot>
    </DropdownMenuTrigger>

    <DropdownMenuPortal>
      <DropdownMenuContent
        :side-offset="8"
        class="min-w-[200px] border-2 border-primary bg-white p-2 shadow-[8px_8px_0px_#000] z-50 uppercase animate-in fade-in zoom-in duration-200"
      >
        <DropdownMenuItem
          v-for="(item, index) in items"
          :key="index"
          @select="item.onClick"
          :class="
            cn(
              'flex items-center justify-between p-3.5 text-xs font-black cursor-pointer outline-none transition-colors hover:bg-black hover:text-white',
              item.variant === 'danger' && 'hover:bg-[#E61D23] text-[#E61D23] hover:text-white',
            )
          "
        >
          <div class="flex items-center gap-3">
            <component :is="item.icon" v-if="item.icon" class="w-4 h-4" />
            {{ item.label }}
          </div>
          <ChevronRight v-if="!item.icon" class="w-3 h-3 opacity-30" />
        </DropdownMenuItem>

        <DropdownMenuSeparator class="h-[2px] bg-primary my-1" />
        <DropdownMenuArrow class="fill-primary" />
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>
