<script setup lang="ts">
import {
  AppGrid,
  AppCard,
  AppButton,
  AppBadge,
  AppAvatar,
  AppTabs,
  AppInput,
  AppDropdown,
  AppModal,
} from '@/shared/ui'
import type { LucideIcon } from 'lucide-vue-next'
import {
  MousePointer2,
  Layers,
  Activity,
  ChevronDown,
  Mail,
  Settings,
  Plus,
  ArrowRight,
  Sparkles,
  Zap,
  Box,
  Layout,
  Terminal,
  ShieldCheck,
  Bot,
} from 'lucide-vue-next'
import { useRoute } from 'vue-router'

const categories = [
  { value: 'interaction', label: 'Interaction Nodes' },
  { value: 'structure', label: 'Structural Logic' },
  { value: 'intelligence', label: 'Data Intelligence' },
]

const dropdownItems = [
  { label: 'Edit Node', icon: Settings, onClick: () => {} },
  { label: 'System Logs', icon: Terminal, onClick: () => {} },
  { label: 'Purge Sync', icon: Zap, variant: 'danger' as const, onClick: () => {} },
]

const route = useRoute()
</script>

<template>
  <div class="space-y-64">
    <!-- Showcase Header (Industrial Lab) -->
    <header class="border-b-[16px] border-primary pb-24 space-y-12">
      <div class="flex items-center gap-6">
        <AppBadge variant="warning">Showcase V-01</AppBadge>
        <span class="text-[11px] font-black uppercase tracking-[0.5em] opacity-40 italic"
          >System Component Gallery</span
        >
      </div>
      <h1 class="text-[14rem] font-black uppercase tracking-tighter leading-[0.75] italic">
        Component <br />
        Showcase.
      </h1>
      <p
        class="text-4xl font-black uppercase tracking-[0.2em] text-[#1a1a1a]/40 max-w-5xl leading-relaxed italic border-l-[16px] border-primary pl-16"
      >
        An industrial laboratory of geometric units. Every node is structurally verified through the
        V-01 protocol.
      </p>
    </header>

    <AppTabs :items="categories" default-value="interaction">
      <!-- Interaction Nodes (Buttons, Inputs, Modals) -->
      <template #interaction>
        <AppGrid :cols="12" class="gap-12 mt-16">
          <!-- Button Matrix -->
          <AppCard
            class="col-span-12 lg:col-span-8 p-16 space-y-16 border-8 border-primary bg-gray-50"
          >
            <div class="flex justify-between items-end border-b-4 border-primary pb-8">
              <h3 class="text-5xl font-black uppercase italic tracking-tighter">Button / Matrix</h3>
              <MousePointer2 :size="32" class="opacity-20" />
            </div>
            <div class="grid grid-cols-2 md:grid-cols-3 gap-12">
              <div class="space-y-4">
                <span class="text-[10px] font-black uppercase tracking-widest opacity-40"
                  >Primary / Solid</span
                >
                <AppButton intent="primary" size="lg" :rightIcon="ArrowRight" class="w-full"
                  >Initialize</AppButton
                >
              </div>
              <div class="space-y-4">
                <span class="text-[10px] font-black uppercase tracking-widest opacity-40"
                  >Outline / Hollow</span
                >
                <AppButton intent="outline" size="lg" class="w-full">Audit Node</AppButton>
              </div>
              <div class="space-y-4">
                <span class="text-[10px] font-black uppercase tracking-widest opacity-40"
                  >Ghost / Minimal</span
                >
                <AppButton intent="ghost" size="lg" class="w-full underline underline-offset-8"
                  >Browse Spec</AppButton
                >
              </div>
              <div class="space-y-4">
                <span class="text-[10px] font-black uppercase tracking-widest opacity-40"
                  >Functional / Icon</span
                >
                <AppButton
                  size="icon"
                  class="bg-[#FFD200] text-black border-2 border-primary scale-125 mx-auto"
                >
                  <Plus :size="20" />
                </AppButton>
              </div>
              <div class="space-y-4">
                <span class="text-[10px] font-black uppercase tracking-widest opacity-40"
                  >Destructive / Alert</span
                >
                <AppButton
                  intent="primary"
                  class="bg-[#E61D23] border-0 w-full animate-pulse shadow-[8px_8px_0px_#000]"
                  >System Purge</AppButton
                >
              </div>
            </div>
          </AppCard>

          <!-- Input & Overlays -->
          <div class="col-span-12 lg:col-span-4 space-y-12">
            <AppCard
              class="p-12 space-y-8 border-8 border-primary md:h-full flex flex-col justify-between"
            >
              <div class="space-y-8">
                <h4
                  class="text-3xl font-black uppercase italic tracking-tighter border-b-2 border-primary/10 pb-4"
                >
                  Data Entry
                </h4>
                <AppInput
                  label="Identity Code"
                  placeholder="V-01-XXXX-2026"
                  :leftIcon="ShieldCheck"
                />
                <AppInput
                  label="AI Prompt"
                  placeholder="IA System Command.."
                  :leftIcon="Sparkles"
                />
              </div>
              <AppModal
                title="System Configuration"
                trigger-text="Execute Overlays"
                trigger-variant="outline"
                class="mt-8 border-4 border-primary font-black uppercase"
              >
                <div class="py-12 space-y-8">
                  <h5 class="text-4xl font-black uppercase italic tracking-tighter">
                    Modal Node / 01
                  </h5>
                  <p class="text-xl font-black uppercase opacity-60 leading-relaxed italic">
                    Configure parameters for industrial alignment.
                  </p>
                  <div
                    class="p-8 bg-gray-50 border-4 border-dashed border-primary font-black uppercase text-xs tracking-widest italic opacity-40"
                  >
                    Parameters locked by V-01 Security.
                  </div>
                </div>
              </AppModal>
            </AppCard>
          </div>
        </AppGrid>
      </template>

      <!-- Structural Logic (Grids, Cards) -->
      <template #structure>
        <AppGrid :cols="12" class="gap-12 mt-16">
          <AppCard
            class="col-span-12 lg:col-span-6 h-[500px] border-8 border-primary bg-black text-white p-12 flex flex-col justify-between relative overflow-hidden"
          >
            <div class="space-y-4 relative z-10">
              <span class="text-[12px] font-black uppercase tracking-[0.5em] text-[#FFD200] italic"
                >Primary Carrier</span
              >
              <h2 class="text-6xl font-black uppercase tracking-tighter leading-none italic">
                Massive <br />
                Negative Space.
              </h2>
            </div>
            <div class="h-24 w-full bg-white/5 border-2 border-white/10 relative z-10"></div>
            <Box
              :size="400"
              stroke-width="0.5"
              class="absolute -right-32 -bottom-32 opacity-10 rotate-12"
            />
          </AppCard>

          <AppCard
            v-for="i in 2"
            :key="i"
            class="col-span-12 lg:col-span-3 border-8 border-primary bg-gray-50 p-12 space-y-8 h-full"
          >
            <div class="flex justify-between items-center border-b-2 border-primary pb-4">
              <h4 class="text-2xl font-black uppercase italic">Cluster Node</h4>
              <span class="text-[10px] font-black opacity-30 italic">L/0{{ i }}</span>
            </div>
            <p
              class="text-[11px] font-black uppercase opacity-40 leading-loose italic tracking-widest"
            >
              Geometric carriers for high-density industrial data. Modular. Precise. Total.
            </p>
            <div
              class="h-32 bg-primary/5 border-2 border-dashed border-primary/20 flex items-center justify-center italic text-[10px] opacity-20 uppercase font-black"
            >
              Void Buffer
            </div>
          </AppCard>

          <div class="col-span-12 grid grid-cols-4 lg:grid-cols-8 gap-8">
            <div
              v-for="i in 8"
              :key="i"
              class="aspect-square border-4 border-primary/10 hover:border-primary transition-colors flex items-center justify-center group"
            >
              <Layout :size="24" class="opacity-10 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </AppGrid>
      </template>

      <!-- Data Intelligence (Tabs, Badge, Avatar) -->
      <template #intelligence>
        <AppGrid :cols="12" class="gap-12 mt-16">
          <!-- Badge & Status Protocol -->
          <AppCard
            class="col-span-12 lg:col-span-4 p-12 space-y-12 border-8 border-primary bg-gray-50"
          >
            <h3
              class="text-4xl font-black uppercase italic tracking-tighter border-b-4 border-primary pb-4 leading-none"
            >
              Status <br />
              Protocol.
            </h3>
            <div class="grid grid-cols-2 gap-8">
              <div
                v-for="b in [
                  { l: 'Active Node', v: 'default' as const },
                  { l: 'Review Cluster', v: 'warning' as const },
                  { l: 'System Alert', v: 'destructive' as const },
                  { l: 'Archive State', v: 'secondary' as const },
                ] as const"
                :key="b.l"
                class="space-y-4 p-4 border-2 border-primary/5 hover:border-primary transition-colors"
              >
                <span class="text-[9px] font-black uppercase tracking-widest opacity-40">{{
                  b.l
                }}</span>
                <AppBadge :variant="b.v" size="md" class="w-full justify-center">{{
                  b.v.toUpperCase()
                }}</AppBadge>
              </div>
            </div>
          </AppCard>

          <!-- Teams & Avatars -->
          <AppCard
            class="col-span-12 lg:col-span-8 p-12 border-8 border-primary bg-[#1a1a1a] text-white flex flex-col justify-between"
          >
            <div class="flex justify-between items-start border-b border-white/20 pb-8">
              <div class="space-y-2">
                <h3
                  class="text-5xl font-black uppercase italic tracking-tighter leading-none italic"
                >
                  Team <br />
                  Intelligence.
                </h3>
                <p class="text-[11px] font-black uppercase tracking-[0.4em] opacity-40">
                  System Node Personnel
                </p>
              </div>
              <Bot :size="48" class="text-[#FFD200]" />
            </div>

            <div class="flex flex-wrap gap-12 py-16">
              <div
                v-for="m in [
                  { n: 'Walter G', i: 'WG', r: 'Architecture' },
                  { n: 'Mies vd R', i: 'MR', r: 'Structure' },
                  { n: 'Anni Albers', i: 'AA', r: 'UI/UX' },
                ]"
                :key="m.n"
                class="flex items-center gap-6 group cursor-pointer"
              >
                <AppAvatar
                  :fallback="m.i"
                  size="lg"
                  class="border-4 border-white group-hover:border-[#FFD200] transition-colors"
                />
                <div class="space-y-1">
                  <h4 class="text-lg font-black uppercase italic tracking-tighter">{{ m.n }}</h4>
                  <p class="text-[10px] font-black uppercase tracking-widest opacity-40">
                    {{ m.r }}
                  </p>
                </div>
              </div>
            </div>

            <div
              class="flex justify-between border-t border-white/20 pt-8 mt-auto italic text-[10px] font-black uppercase tracking-widest opacity-30"
            >
              <span>Active Synchronizers: 14</span>
              <span>Last Sync: 2ms ago</span>
            </div>
          </AppCard>
        </AppGrid>
      </template>
    </AppTabs>
  </div>
</template>
