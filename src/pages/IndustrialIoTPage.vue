<script setup lang="ts">
import { AppGrid, AppCard, AppButton, AppBadge } from '@/shared/ui'
import {
  Settings,
  Zap,
  ArrowLeft,
  Settings2,
  Box,
  Cpu,
  Activity,
  ShieldAlert,
  HardDrive,
} from 'lucide-vue-next'

const machines = [
  {
    id: 'MCH-01',
    status: 'active',
    temp: '42°C',
    vibration: '2.1Hz',
    badge: 'default' as const,
    card: 'default' as const,
  },
  {
    id: 'MCH-02',
    status: 'warning',
    temp: '71°C',
    vibration: '8.4Hz',
    badge: 'yellow' as const,
    card: 'yellow' as const,
  },
  {
    id: 'MCH-03',
    status: 'critical',
    temp: '94°C',
    vibration: '22.1Hz',
    badge: 'destructive' as const,
    card: 'red' as const,
  },
]
</script>

<template>
  <div class="space-y-48">
    <!-- IoT Header (Pure Industrial) -->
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
          class="text-[12rem] font-black uppercase tracking-tighter leading-[0.8] italic text-[#FFD200]"
        >
          Ind <br />
          IOT.
        </h1>
        <div class="flex items-center gap-6 pt-4">
          <AppBadge variant="warning">Operational Sync</AppBadge>
          <span class="text-[10px] font-black uppercase tracking-[0.5em] opacity-40 italic"
            >Industrial Cluster Control</span
          >
        </div>
      </div>
      <div class="flex gap-12 items-end">
        <div
          v-for="stat in [
            { l: 'Nodes', v: '184' },
            { l: 'Load', v: '4.2kW' },
          ]"
          :key="stat.l"
          class="text-right"
        >
          <span class="text-[10px] font-black uppercase tracking-widest opacity-40 italic">{{
            stat.l
          }}</span>
          <div class="text-5xl font-black italic tracking-tighter text-[#FFD200]">{{ stat.v }}</div>
        </div>
      </div>
    </header>

    <!-- Machine Assets Bento (Zero Tolerance Engineering) -->
    <AppGrid :cols="12" class="gap-12">
      <AppCard
        v-for="m in machines"
        :key="m.id"
        :variant="m.card"
        class="col-span-12 lg:col-span-4 p-12 flex flex-col justify-between group overflow-hidden relative min-h-[500px] border-8 border-primary"
      >
        <div
          class="flex justify-between items-start border-b border-primary/10 pb-6 relative z-10 transition-all group-hover:border-primary"
        >
          <div class="space-y-1">
            <span
              class="text-[10px] font-black uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-opacity"
              >Asset ID: {{ m.id }}</span
            >
            <h3 class="text-4xl font-black uppercase italic tracking-tighter leading-none">
              Machine <br />
              Hub Node.
            </h3>
          </div>
          <div
            :class="[
              'w-6 h-6',
              m.status === 'active'
                ? 'bg-[#FFD200]'
                : m.status === 'warning'
                  ? 'bg-white animate-pulse'
                  : 'bg-black animate-ping',
            ]"
          ></div>
        </div>

        <div
          class="absolute right-0 top-1/2 -translate-y-1/2 opacity-5 group-hover:opacity-10 transition-opacity"
        >
          <Settings :size="400" stroke-width="0.5" class="rotate-12" />
        </div>

        <div class="space-y-12 z-10">
          <div
            class="grid grid-cols-2 gap-12 border-t border-primary/10 pt-12 group-hover:border-primary/20"
          >
            <div class="space-y-2">
              <span class="text-[10px] font-black uppercase tracking-widest opacity-40"
                >Temp Node</span
              >
              <div class="text-5xl font-black italic tracking-tighter leading-none">
                {{ m.temp }}
              </div>
            </div>
            <div class="space-y-2">
              <span class="text-[10px] font-black uppercase tracking-widest opacity-40"
                >Vibration</span
              >
              <div class="text-5xl font-black italic tracking-tighter leading-none">
                {{ m.vibration }}
              </div>
            </div>
          </div>
          <div class="flex gap-4 pt-12">
            <AppButton
              intent="primary"
              size="lg"
              class="flex-1 uppercase tracking-widest bg-black text-white hover:bg-white hover:text-black hover:border-black border-2 border-black"
              :class="m.status === 'critical' ? 'bg-black animate-pulse' : ''"
              >Audit Node</AppButton
            >
            <AppButton
              intent="outline"
              size="lg"
              class="flex-1 uppercase tracking-widest border-black text-black"
              >History</AppButton
            >
          </div>
        </div>
      </AppCard>

      <!-- Global Network (Master Control Node) -->
      <AppCard
        class="col-span-12 bg-black text-white border-0 flex flex-col justify-between p-12 overflow-hidden relative min-h-[600px]"
      >
        <div
          class="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 border-b border-white/20 pb-12 relative z-10 p-6 bg-white/5"
        >
          <div class="space-y-6">
            <h3 class="text-8xl font-black uppercase italic tracking-tighter leading-none">
              Network <br />
              Topology Visualization.
            </h3>
            <p class="text-2xl font-black uppercase tracking-tight italic opacity-40 max-w-2xl">
              Real-time modular orchestration across all industrial clusters.
            </p>
          </div>
          <div class="flex gap-4">
            <AppBadge variant="warning">V-01 Protocol Master</AppBadge>
            <Box :size="48" class="opacity-20" />
          </div>
        </div>

        <div class="flex gap-6 items-end h-[400px] py-12 px-6 relative z-10">
          <div
            v-for="i in 18"
            :key="i"
            class="flex-1 bg-white/10 hover:bg-[#FFD200] transition-all border-b-8 border-[#FFD200]/20"
            :style="{ height: 10 + (i % 5) * 20 + '%' }"
          >
            <div
              class="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-black italic opacity-20"
            >
              N-{{ i }}
            </div>
          </div>
        </div>

        <Zap
          :size="600"
          stroke-width="0.5"
          class="absolute -left-32 -bottom-32 opacity-5 rotate-45"
        />
      </AppCard>
    </AppGrid>

    <!-- Industrial Summary Logic -->
    <section
      class="grid grid-cols-1 md:grid-cols-2 gap-48 items-center border-t-[16px] border-[#FFD200] pt-24"
    >
      <div class="space-y-8">
        <h2
          class="text-7xl font-black uppercase tracking-tighter leading-none italic text-[#FFD200]"
        >
          Operational <br />
          Integrity.
        </h2>
        <p
          class="text-2xl font-black uppercase opacity-60 leading-relaxed max-w-md italic tracking-tight leading-none text-black"
        >
          Managing high-velocity industrial nodes through geometric status-colors. Red is Critical.
          Yellow is Warning. Black is Pure Order.
        </p>
        <div class="flex gap-4 pt-4">
          <AppBadge variant="secondary">IOT/04</AppBadge>
          <AppBadge variant="secondary">Sync/V-01</AppBadge>
        </div>
      </div>
      <AppCard
        class="bg-gray-100 p-24 relative overflow-hidden group border-l-[12px] border-[#FFD200]"
      >
        <Activity :size="120" stroke-width="0.5" class="opacity-10" />
        <p
          class="mt-12 text-xl font-black uppercase tracking-[0.3em] text-[#FFD200]/40 italic leading-loose"
        >
          Governed by the V-01 Protocol // 2026 Industrial Hub.
        </p>
      </AppCard>
    </section>
  </div>
</template>
