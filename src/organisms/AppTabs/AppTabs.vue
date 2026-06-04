<script setup lang="ts">
import {
  TabsContent,
  TabsIndicator,
  TabsList,
  TabsRoot,
  TabsTrigger,
} from 'radix-vue'

interface TabItem {
  value: string
  label: string
}

defineProps<{
  items: TabItem[]
  defaultValue?: string
  label?: string
}>()
</script>

<template>
  <TabsRoot :defaultValue="defaultValue || items[0]?.value" class="flex flex-col w-full">
    <TabsList
      class="relative flex shrink-0 border-b-4 border-primary"
      :aria-label="label"
    >
      <TabsIndicator
        class="absolute bottom-[-4px] left-0 h-1 w-[--radix-tabs-indicator-size] translate-x-[--radix-tabs-indicator-position] rounded-full transition-[width,transform] duration-300"
      >
        <div class="h-full w-full bg-[#E61D23]" />
      </TabsIndicator>
      <TabsTrigger
        v-for="item in items"
        :key="item.value"
        class="bg-white px-8 py-4 h-[45px] flex-1 flex items-center justify-center text-[10px] font-black uppercase tracking-widest leading-none select-none first:rounded-tl-md last:rounded-tr-md hover:text-[#E61D23] data-[state=active]:text-[#E61D23] outline-none cursor-default transition-colors"
        :value="item.value"
      >
        {{ item.label }}
      </TabsTrigger>
    </TabsList>
    <div class="mt-12">
      <template v-for="item in items" :key="item.value">
        <TabsContent
          :value="item.value"
          class="outline-none animate-in fade-in duration-500"
        >
          <slot :name="item.value" />
        </TabsContent>
      </template>
    </div>
  </TabsRoot>
</template>


