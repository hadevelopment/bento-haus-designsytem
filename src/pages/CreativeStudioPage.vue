<script setup lang="ts">
import { AppGrid, AppCard, AppButton, AppBadge } from '@/shared/ui'
import {
  Camera,
  Layers,
  Maximize,
  ArrowLeft,
  Share2,
  FileCode,
  Shapes,
  Palette,
  Maximize2,
  Zap,
} from 'lucide-vue-next'

const projects = [
  { id: 1, title: 'Berlin Monolith', category: 'Architecture', image: '#f5f5f5' },
  { id: 2, title: 'Geometric Flow', category: 'Photography', image: '#eee' },
  { id: 3, title: 'Space/08', category: 'Exhibition', image: '#e0e0e0' },
]
</script>

<template>
  <div class="space-y-64">
    <!-- Studio Header (Pure Aesthetic Logic) -->
    <header
      class="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 border-b-[16px] border-primary pb-16"
    >
      <div class="space-y-6">
        <AppButton
          to="/solutions"
          intent="ghost"
          size="sm"
          :leftIcon="ArrowLeft"
          class="px-0 opacity-40 hover:opacity-100 italic"
          >Solutions Cluster</AppButton
        >
        <h1
          class="text-[12rem] font-black uppercase tracking-tighter leading-[0.8] italic text-[#E61D23]"
        >
          Studio <br />
          V-01.
        </h1>
        <div class="flex items-center gap-6 pt-4">
          <AppBadge variant="destructive">Creative Sync active</AppBadge>
          <span class="text-[10px] font-black uppercase tracking-[0.5em] opacity-40 italic"
            >System Node / Design</span
          >
        </div>
      </div>
      <div class="flex gap-12 items-end">
        <div
          v-for="stat in [
            { l: 'Renders', v: '08' },
            { l: 'DPI', v: '600' },
          ]"
          :key="stat.l"
          class="text-right"
        >
          <span class="text-[10px] font-black uppercase tracking-widest opacity-40 italic">{{
            stat.l
          }}</span>
          <div class="text-5xl font-black italic tracking-tighter text-[#E61D23]">{{ stat.v }}</div>
        </div>
      </div>
    </header>

    <!-- Studio Bento (High-End Portfolio Logic) -->
    <AppGrid :cols="12" class="gap-12">
      <!-- Master Case Study -->
      <AppCard
        class="col-span-12 lg:col-span-8 p-0 border-[12px] border-primary bg-gray-50 flex flex-col justify-between min-h-[600px] overflow-hidden group relative"
      >
        <div class="w-full h-full bg-[#E61D23]/5 flex items-center justify-center relative py-48">
          <div class="absolute top-12 left-12 space-y-2 z-10">
            <span class="text-[11px] font-black uppercase tracking-[0.5em] opacity-30"
              >Featured / 01</span
            >
            <h2 class="text-8xl font-black uppercase italic tracking-tighter leading-none italic">
              Berlin <br />
              Monolith.
            </h2>
          </div>
          <Palette :size="300" stroke-width="0.5" class="text-[#E61D23]/10" />
          <div
            class="absolute bottom-12 right-12 z-10 transition-transform group-hover:translate-x-4"
          >
            <AppButton
              intent="primary"
              size="lg"
              class="bg-[#E61D23] border-0 text-white shadow-[12px_12px_0px_#000]"
              >View Analysis</AppButton
            >
          </div>
        </div>

        <div
          class="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-700 bg-opacity-95 p-24 flex items-center justify-center"
        >
          <p class="text-4xl font-black uppercase italic text-center leading-none tracking-tighter">
            Geometric Purity <br />
            Manifested.
          </p>
        </div>
      </AppCard>

      <!-- Studio Philosophy Node -->
      <AppCard
        class="col-span-12 lg:col-span-4 bg-black text-white p-12 flex flex-col justify-between border-0 min-h-[600px] group"
      >
        <div
          class="flex justify-between items-start border-b border-white/20 pb-8 transition-all group-hover:border-white"
        >
          <h3 class="text-4xl font-black uppercase italic tracking-tighter leading-none">
            The <br />
            Bauhaus <br />
            Logic.
          </h3>
          <Shapes :size="48" class="text-[#FFD200]" />
        </div>
        <div class="space-y-12 py-16">
          <p
            class="text-2xl font-black uppercase tracking-tight italic opacity-40 leading-relaxed group-hover:opacity-100 transition-opacity"
          >
            Integrating geometric standards into modern agency workflows. Every project is a node.
            Every render is a proof of strategy.
          </p>
          <div class="space-y-4">
            <div v-for="i in 4" :key="i" class="h-1 bg-white/5 relative overflow-hidden">
              <div
                class="absolute inset-0 bg-white/20"
                :style="{ width: 20 + Math.random() * 80 + '%' }"
              ></div>
            </div>
          </div>
        </div>
        <AppButton
          intent="outline"
          size="lg"
          class="border-white text-white w-full hover:bg-white hover:text-black uppercase tracking-[0.2em] scale-105"
          >Request Portfolio</AppButton
        >
      </AppCard>

      <!-- Sub-Scenarios -->
      <div
        v-for="p in projects"
        :key="p.id"
        class="col-span-12 lg:col-span-4 space-y-12 group cursor-pointer border-t-8 border-primary pt-12"
      >
        <div
          class="aspect-video bg-gray-50 border-4 border-dotted border-primary flex items-center justify-center relative overflow-hidden"
        >
          <Maximize2
            :size="48"
            class="opacity-10 group-hover:opacity-100 transition-all group-hover:scale-150"
          />
          <div
            class="absolute inset-0 bg-[#E61D23]/5 translate-y-full group-hover:translate-y-0 transition-transform"
          ></div>
        </div>
        <div class="space-y-2">
          <AppBadge variant="secondary" size="sm">{{ p.category }}</AppBadge>
          <h4 class="text-5xl font-black uppercase italic tracking-tighter leading-none italic">
            {{ p.title }}
          </h4>
        </div>
      </div>
    </AppGrid>

    <!-- Studio Strategic Call -->
    <section
      class="grid grid-cols-1 md:grid-cols-2 gap-48 items-center border-t-[16px] border-[#E61D23] pt-24"
    >
      <div class="space-y-8">
        <h2
          class="text-7xl font-black uppercase tracking-tighter leading-none italic text-[#E61D23]"
        >
          Negative <br />
          Thinking.
        </h2>
        <p
          class="text-2xl font-black uppercase opacity-60 leading-relaxed max-w-md italic tracking-tight leading-none text-black"
        >
          We believe in the power of the Void. Our agency doesn't build decor; we build structural
          clarity.
        </p>
        <div class="flex gap-4 pt-4">
          <AppBadge variant="secondary" size="md">Artisan/01</AppBadge>
          <Zap :size="24" class="opacity-10" />
        </div>
      </div>
      <AppCard
        class="bg-gray-50 p-24 border-l-[12px] border-[#E61D23] h-full flex items-center justify-center"
      >
        <div
          class="text-6xl font-black uppercase italic tracking-[ -0.1em] opacity-40 leading-[0.7] text-center"
        >
          Form <br />
          follows <br />
          Function.
        </div>
      </AppCard>
    </section>
  </div>
</template>
