<script setup lang="ts">
import { AppGrid, AppCard, AppButton, AppBadge } from '@/shared/ui'
import {
  Terminal,
  Cpu,
  Settings,
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  Activity,
  Zap,
  Layers,
  Search,
  Bot,
} from 'lucide-vue-next'

const logs = [
  { id: 'LOG-412', msg: 'System node re-synchronized successfully.', type: 'info' },
  { id: 'LOG-413', msg: 'Secondary cluster load increase detected.', type: 'warning' },
  { id: 'LOG-414', msg: 'Deployment V-01.0.4 completed.', type: 'success' },
]
</script>

<template>
  <div class="space-y-48">
    <!-- Dev Header (Pure Industrial Console) -->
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
        <h1 class="text-[12rem] font-black uppercase tracking-tighter leading-[0.8] italic">
          Dev <br />
          Infra.
        </h1>
        <div class="flex items-center gap-6 pt-4">
          <AppBadge variant="secondary">Cluster Sync active</AppBadge>
          <span class="text-[10px] font-black uppercase tracking-[0.5em] opacity-40 italic"
            >System Node / DevOps</span
          >
        </div>
      </div>
      <div class="flex gap-12 items-end">
        <div
          v-for="stat in [
            { l: 'Instances', v: '142' },
            { l: 'Health', v: '99%' },
          ]"
          :key="stat.l"
          class="text-right"
        >
          <span class="text-[10px] font-black uppercase tracking-widest opacity-40 italic">{{
            stat.l
          }}</span>
          <div class="text-5xl font-black italic tracking-tighter">{{ stat.v }}</div>
        </div>
      </div>
    </header>

    <!-- Dev Dashboard (Brutalist Architecture) -->
    <AppGrid :cols="12" class="gap-12">
      <!-- Live Console Node -->
      <AppCard
        class="col-span-12 lg:col-span-7 bg-[#1a1a1a] text-white p-12 border-0 flex flex-col justify-between min-h-[500px] overflow-hidden group"
      >
        <div
          class="flex justify-between items-start border-b border-white/20 pb-8 relative z-10 transition-all p-4"
        >
          <div class="space-y-2">
            <h3 class="text-4xl font-black uppercase italic tracking-tighter leading-none italic">
              System <br />
              Console Hub.
            </h3>
            <p
              class="text-[10px] font-black uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-opacity"
            >
              Real-time modular logs // V-01 Protocol
            </p>
          </div>
          <Terminal :size="32" class="text-white opacity-20" />
        </div>

        <div class="space-y-8 py-16 z-10">
          <div
            v-for="log in logs"
            :key="log.id"
            class="p-4 bg-white/5 border-l-4 border-white/10 flex justify-between items-center group/log hover:bg-white/10 transition-all cursor-pointer"
          >
            <div class="flex gap-6 items-center">
              <span class="text-[10px] font-black opacity-20 font-mono">{{ log.id }}</span>
              <p class="text-lg font-black uppercase italic italic tracking-tight">{{ log.msg }}</p>
            </div>
            <ChevronRight
              :size="16"
              class="opacity-0 group-hover/log:opacity-100 translate-x-2 transition-all"
            />
          </div>
        </div>

        <div class="relative z-10 border-t border-white/20 pt-12 flex justify-between items-center">
          <div
            class="flex items-center gap-4 text-[11px] font-black uppercase tracking-widest opacity-30 italic"
          >
            <Bot :size="16" /> IA Monitored Data
          </div>
          <AppButton
            intent="primary"
            size="lg"
            class="bg-white text-black hover:bg-[#FFD200] border-0 scale-105"
            >Deploy Cluster</AppButton
          >
        </div>

        <Zap
          :size="500"
          stroke-width="0.5"
          class="absolute -right-32 -bottom-32 opacity-5 rotate-12"
        />
      </AppCard>

      <!-- Stats Matrix Node -->
      <AppGrid :cols="2" class="col-span-12 lg:col-span-5 gap-12">
        <AppCard
          v-for="stat in [
            { l: 'CPU/Load', v: '14%', icon: Cpu },
            { l: 'Memory Flux', v: '0.42Gb', icon: Activity },
            { l: 'Node Sync', v: '100%', icon: ShieldCheck },
            { l: 'Latency', v: '2ms', icon: Zap },
          ]"
          :key="stat.l"
          class="p-12 border-8 border-primary flex flex-col justify-between group h-full"
        >
          <component
            :is="stat.icon"
            :size="32"
            stroke-width="2.5"
            class="opacity-20 group-hover:opacity-100 transition-opacity"
          />
          <div
            class="space-y-2 mt-12 pb-8 border-b-2 border-primary/10 transition-all group-hover:border-primary"
          >
            <span class="text-[10px] font-black uppercase tracking-widest opacity-40">{{
              stat.l
            }}</span>
            <div class="text-5xl font-black italic tracking-tighter">{{ stat.v }}</div>
          </div>
        </AppCard>
      </AppGrid>
    </AppGrid>

    <!-- Infra Summary (Industrial Manifesto) -->
    <section
      class="grid grid-cols-1 md:grid-cols-2 gap-48 items-center border-t-[16px] border-primary pt-24"
    >
      <div class="space-y-8">
        <h2 class="text-7xl font-black uppercase tracking-tighter leading-none italic">
          System <br />
          Scalability.
        </h2>
        <p
          class="text-2xl font-black uppercase opacity-60 leading-relaxed max-w-md italic tracking-tight leading-none text-black"
        >
          Maximum structural integrity for large-scale SaaS environments. The architecture is the
          product.
        </p>
        <div class="flex gap-4 pt-4">
          <AppBadge variant="secondary">Dev/01</AppBadge>
          <AppBadge variant="secondary">Scale/V-01</AppBadge>
        </div>
      </div>
      <AppCard
        class="bg-gray-50 p-24 relative overflow-hidden group border-l-[12px] border-primary h-full flex flex-col justify-center"
      >
        <Layers :size="120" stroke-width="0.5" class="opacity-10" />
        <p
          class="mt-12 text-xl font-black uppercase tracking-[0.3em] text-primary/40 italic leading-loose"
        >
          Managed by the V-01 Infrastructure Protocol // 2026 SysLog.
        </p>
      </AppCard>
    </section>
  </div>
</template>
