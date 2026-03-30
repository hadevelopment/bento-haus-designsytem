<script setup lang="ts">
import { AppButton, AppCard, AppGrid, AppLayout, AppBadge } from '@/shared/ui'
import {
  Plus,
  ArrowRight,
  LayoutDashboard,
  Search,
  Bell,
  Settings,
  Lock,
  Zap,
  ShieldCheck,
} from 'lucide-vue-next'
</script>

<template>
  <div class="space-y-64">
    <!-- Hero (Radical Minimalism) -->
    <section class="max-w-6xl space-y-16 border-l-[16px] border-primary pl-24 ml-12 py-12">
      <h1 class="text-[12rem] font-black uppercase tracking-tighter leading-[0.75] italic">
        Geometric <br />
        Order.
      </h1>
      <p
        class="text-3xl font-black uppercase tracking-[0.2em] text-[#1a1a1a]/40 leading-relaxed max-w-4xl italic border-b-8 border-primary/10 pb-12"
      >
        A Design Protocol for industrial ecosystems. Built on pure logic and space.
      </p>
      <div class="flex gap-12 pt-12">
        <AppButton
          intent="primary"
          size="lg"
          :rightIcon="ArrowRight"
          class="text-2xl px-12 py-8 scale-110"
          >Initialize/V-01</AppButton
        >
        <AppButton intent="ghost" size="lg" class="text-xl opacity-40 hover:opacity-100"
          >Browse Spec</AppButton
        >
      </div>
    </section>

    <!-- The V-01 Thermometer & Core Bento -->
    <AppGrid :cols="12" class="gap-12">
      <!-- Integrity Card (The Pulse) -->
      <AppCard
        class="col-span-12 lg:col-span-6 bg-[#1a1a1a] text-white p-12 border-[12px] border-primary group overflow-hidden"
      >
        <div
          class="flex justify-between items-start border-b border-white/20 pb-8 mb-12 relative z-10 transition-all group-hover:bg-primary group-hover:border-primary p-4"
        >
          <div class="space-y-4">
            <h3 class="text-5xl font-black uppercase italic tracking-tighter italic leading-none">
              Protocol / Integrity
            </h3>
            <p class="text-[12px] font-black uppercase tracking-[0.5em] opacity-40">
              System Node Active // 2026
            </p>
          </div>
          <div class="text-[8rem] font-black italic text-[#FFD200] leading-none">92%</div>
        </div>

        <div
          class="relative h-48 bg-white/5 border-2 border-white/10 p-4 flex items-end gap-2 group-hover:border-primary transition-all"
        >
          <div
            v-for="i in 24"
            :key="i"
            class="flex-1 bg-white/10 hover:bg-[#FFD200] transition-transform duration-500 hover:scale-y-110"
            :style="{ height: 10 + (i % 8) * 12 + '%' }"
          ></div>
          <div
            class="absolute inset-0 bg-gradient-to-r from-transparent via-[#E61D23]/10 to-transparent animate-pulse -translate-x-full group-hover:translate-x-0 transition-transform duration-1000"
          ></div>
        </div>

        <div
          class="mt-12 flex justify-between items-center text-[11px] font-black uppercase tracking-[0.5em] opacity-30 italic"
        >
          <span class="flex items-center gap-4"><Zap :size="20" /> IA Sync: Operational</span>
          <span class="flex items-center gap-4"><ShieldCheck :size="20" /> Secure Protocol</span>
        </div>

        <Plus
          :size="500"
          stroke-width="0.5"
          class="absolute -right-48 -top-48 opacity-5 rotate-45"
        />
      </AppCard>

      <!-- Secondary Heritage Nodes -->
      <AppCard
        variant="red"
        class="col-span-12 md:col-span-3 flex flex-col justify-end p-12 space-y-8 group border-0"
      >
        <span
          class="text-[12px] font-black uppercase tracking-[0.5em] opacity-40 group-hover:opacity-100 transition-opacity"
          >Heritage / 01</span
        >
        <h3 class="text-6xl font-black uppercase tracking-tighter italic leading-none text-white">
          Red <br />
          Vision
        </h3>
      </AppCard>

      <AppCard
        class="col-span-12 md:col-span-3 bg-[#FFD200] flex flex-col justify-between p-12 border-0 group"
      >
        <div class="w-full h-4 bg-black/10 group-hover:bg-black/20 transition-all"></div>
        <h4 class="text-6xl font-black uppercase italic text-black leading-none">
          Yellow <br />
          Logic
        </h4>
        <div class="w-full h-1 bg-black/40"></div>
      </AppCard>
    </AppGrid>

    <!-- Structural Void Principles -->
    <section
      class="grid grid-cols-1 md:grid-cols-2 gap-48 items-center border-t-[16px] border-primary pt-32"
    >
      <div class="space-y-12">
        <h2 class="text-[10rem] font-black uppercase tracking-tighter leading-[0.85] italic">
          Negative <br />
          Thinking
        </h2>
        <p
          class="text-2xl font-black uppercase opacity-40 leading-relaxed max-w-2xl italic tracking-tight"
        >
          By intentionally leaving space empty, we emphasize what truly matters. In the Bauhaus V-01
          protocol, we don't fill the void; we celebrate it.
        </p>
        <div class="flex gap-8">
          <AppBadge variant="secondary" size="md">Space/01</AppBadge>
          <AppBadge variant="secondary" size="md">Logic/02</AppBadge>
          <AppBadge variant="secondary" size="md">Integrity/03</AppBadge>
        </div>
      </div>
      <div class="bg-gray-50 p-48 relative overflow-hidden group border-l-[12px] border-primary">
        <div
          class="absolute inset-0 bg-primary opacity-5 -translate-x-full group-hover:translate-x-0 transition-transform duration-1000"
        ></div>
        <Lock :size="240" stroke-width="0.5" class="opacity-10" />
        <div class="relative z-10 space-y-8">
          <p
            class="text-xl font-black uppercase tracking-[0.3em] text-[#1a1a1a]/40 italic leading-loose"
          >
            Security is a geometric property. Each cluster node is structurally verified through the
            V-01 protocol.
          </p>
          <AppButton intent="outline" class="border-2 border-primary">Audit Log</AppButton>
        </div>
      </div>
    </section>

    <!-- Final CTA (Call to Order) -->
    <section class="py-64 text-center space-y-16 border-b-[12px] border-primary">
      <h2 class="text-9xl font-black uppercase italic tracking-tighter">Adopt the Protocol</h2>
      <div class="flex justify-center gap-12">
        <AppButton size="lg" class="bg-black text-white hover:bg-[#FFD200] scale-150 px-12 py-8"
          >Initialize System</AppButton
        >
      </div>
      <p class="text-xs font-black uppercase tracking-[0.8em] opacity-30 mt-24 italic">
        Build the Future of Industrial Automation // 2026
      </p>
    </section>
  </div>
</template>
