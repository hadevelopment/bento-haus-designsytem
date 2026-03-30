<script setup lang="ts">
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from 'radix-vue'
import { X } from 'lucide-vue-next'
import { AppButton } from '@/shared/ui'

interface Props {
  title?: string
  description?: string
  triggerText?: string
  triggerVariant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
}

defineProps<Props>()
</script>

<template>
  <DialogRoot>
    <DialogTrigger asChild>
      <slot name="trigger">
        <AppButton :intent="triggerVariant || 'primary'">
          {{ triggerText || 'Open Modal' }}
        </AppButton>
      </slot>
    </DialogTrigger>
    <DialogPortal>
      <DialogOverlay
        class="bg-black/80 backdrop-blur-sm fixed inset-0 z-50 animate-in fade-in duration-300"
      />
      <DialogContent
        class="fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-8 border-4 border-primary bg-white p-12 shadow-[16px_16px_0px_#000] duration-200 animate-in zoom-in-95"
      >
        <div class="flex flex-col space-y-4">
          <DialogTitle class="text-4xl font-black uppercase italic tracking-tighter leading-none">
            {{ title || 'Protocol Execution' }}
          </DialogTitle>
          <DialogDescription
            class="text-xs font-black uppercase tracking-widest opacity-40 leading-relaxed italic"
          >
            {{
              description ||
              'Please verify the geometric alignment before proceeding with the system operation.'
            }}
          </DialogDescription>
        </div>

        <div class="py-4">
          <slot />
        </div>

        <div class="flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-4 gap-4">
          <DialogClose asChild>
            <AppButton intent="outline">Cancel</AppButton>
          </DialogClose>
          <slot name="footer" />
        </div>

        <DialogClose
          class="absolute right-8 top-8 opacity-40 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
        >
          <X class="h-6 w-6" />
          <span class="sr-only">Close</span>
        </DialogClose>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
