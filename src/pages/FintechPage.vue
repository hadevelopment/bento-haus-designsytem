<script setup lang="ts">
import { AppGrid, AppCard, AppButton, AppBadge, AppAvatar } from '@/shared/ui'
import {
  LineChart,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  ShieldCheck,
  ArrowLeft,
  ChevronRight,
  TrendingUp,
  Activity,
  Zap,
  Lock,
  PieChart,
} from 'lucide-vue-next'

const transactions = [
  { id: 'TX-901', amount: '+ $4,200', type: 'Credit', status: 'verified', date: '21:04' },
  { id: 'TX-902', amount: '- $1,150', type: 'Debit', status: 'pending', date: '22:12' },
  { id: 'TX-903', amount: '+ $12,900', type: 'Transfer', status: 'verified', date: '23:45' },
]
</script>

<template>
  <div class="space-y-48">
    <!-- Fintech Header (Industrial Logic) -->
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
          class="text-[12rem] font-black uppercase tracking-tighter leading-[0.8] italic text-[#0055A4]"
        >
          Fintech <br />
          Core.
        </h1>
        <div class="flex items-center gap-6 pt-4">
          <AppBadge variant="secondary">Fiscal Protocol Active</AppBadge>
          <span class="text-[10px] font-black uppercase tracking-[0.5em] opacity-40 italic"
            >System Node / Banking</span
          >
        </div>
      </div>
      <div class="flex gap-12 items-end">
        <div
          v-for="stat in [
            { l: 'Assets', v: '$14.2M' },
            { l: 'Sync', v: '100%' },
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

    <!-- Financial Bento Grid (Data Density Masterclass) -->
    <AppGrid :cols="12" class="gap-12">
      <!-- Live Market Node -->
      <AppCard class="col-span-12 lg:col-span-8 p-12 bg-gray-50 border-8 border-primary space-y-12">
        <div class="flex justify-between items-start border-b-4 border-primary pb-8">
          <div class="space-y-2">
            <h3 class="text-4xl font-black uppercase italic tracking-tighter">
              Market Visualization
            </h3>
            <p class="text-[10px] font-black uppercase tracking-widest opacity-40">
              Real-time Data Stream // Node 04
            </p>
          </div>
          <TrendingUp :size="32" class="text-[#0055A4]" />
        </div>

        <div class="flex gap-4 items-end h-[300px] border-b-2 border-primary/10 pb-4 group">
          <div
            v-for="i in 20"
            :key="i"
            class="flex-1 bg-primary/5 hover:bg-[#0055A4] transition-all relative group-hover:bg-[#0055A4]/10"
            :style="{ height: 20 + (i % 5) * 20 + '%' }"
          >
            <div
              class="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-black italic opacity-20 group-hover:opacity-100"
            >
              0{{ i }}
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-12 pt-8">
          <div
            v-for="metric in [
              { l: 'Volatility', v: '0.42' },
              { l: 'Alpha Node', v: 'Active' },
              { l: 'Exposure', v: '0.00' },
            ]"
            :key="metric.l"
            class="space-y-2"
          >
            <span class="text-[10px] font-black uppercase tracking-widest opacity-40">{{
              metric.l
            }}</span>
            <div class="text-3xl font-black italic tracking-tighter">{{ metric.v }}</div>
          </div>
        </div>
      </AppCard>

      <!-- Security Node -->
      <AppCard
        class="col-span-12 lg:col-span-4 bg-[#0055A4] text-white flex flex-col justify-between p-12 border-0 group overflow-hidden"
      >
        <div class="flex justify-between items-start border-b border-white/20 pb-8">
          <h3 class="text-3xl font-black uppercase italic tracking-tighter leading-none">
            Fiscal <br />
            Security.
          </h3>
          <ShieldCheck
            :size="48"
            class="text-white group-hover:rotate-12 transition-transform duration-700"
          />
        </div>
        <div class="space-y-12 py-16">
          <p class="text-xl font-black uppercase tracking-tight italic leading-relaxed opacity-60">
            Each node is structurally encrypted through the V-01 Geometric Protocol. Integrity
            confirmed at 100%.
          </p>
          <div class="grid grid-cols-2 gap-8">
            <div class="p-6 bg-white/5 border border-white/10 flex flex-col gap-2">
              <Lock :size="20" class="opacity-40" />
              <span class="text-[9px] font-black uppercase tracking-widest">Protocol L4</span>
            </div>
            <div class="p-6 bg-white/5 border border-white/10 flex flex-col gap-2">
              <Zap :size="20" class="opacity-40" />
              <span class="text-[9px] font-black uppercase tracking-widest">Sync 2ms</span>
            </div>
          </div>
        </div>
        <AppButton
          intent="primary"
          size="lg"
          class="bg-white text-[#0055A4] w-full border-0 uppercase tracking-widest scale-105"
          >Audit Assets</AppButton
        >
      </AppCard>

      <!-- Ledger Node -->
      <div class="col-span-12 lg:col-span-12">
        <AppCard class="p-12 border-8 border-primary bg-white h-full">
          <div
            class="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 border-b-4 border-primary pb-8 mb-12"
          >
            <div class="space-y-2">
              <h4 class="text-5xl font-black uppercase italic tracking-tighter leading-none">
                Ledger Cluster
              </h4>
              <p class="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">
                Verified Transaction Log
              </p>
            </div>
            <div class="flex gap-4">
              <AppButton intent="outline" size="md">Filter Nodes</AppButton>
              <AppButton intent="primary" size="md">Export Data</AppButton>
            </div>
          </div>

          <table
            class="w-full text-left font-black uppercase text-[11px] tracking-widest border-collapse"
          >
            <thead>
              <tr class="bg-gray-50 border-b border-primary/20">
                <th class="p-6 italic opacity-40">Identifier</th>
                <th class="p-6 italic opacity-40">Amount / Vol</th>
                <th class="p-6 italic opacity-40">Protocol</th>
                <th class="p-6 italic opacity-40 text-right">Integrity</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-primary/5">
              <tr
                v-for="t in transactions"
                :key="t.id"
                class="group hover:bg-gray-50 transition-colors"
              >
                <td class="p-8 italic">{{ t.id }}</td>
                <td
                  class="p-8 text-2xl font-black italic tracking-tighter transition-transform group-hover:translate-x-2 duration-300"
                >
                  {{ t.amount }}
                </td>
                <td class="p-8">
                  <AppBadge :variant="t.status === 'verified' ? 'default' : 'warning'" size="sm">{{
                    t.type
                  }}</AppBadge>
                </td>
                <td class="p-8 text-right">
                  <div class="flex justify-end gap-2">
                    <div
                      v-for="i in 12"
                      :key="i"
                      class="w-1.5 h-6 bg-primary/5 transition-all group-hover:bg-[#0055A4]"
                      :style="{ height: 30 + (i % 3) * 30 + '%' }"
                    ></div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </AppCard>
      </div>
    </AppGrid>

    <!-- Fintech Strategic Summary -->
    <section
      class="grid grid-cols-1 md:grid-cols-2 gap-24 items-center border-t-[12px] border-[#0055A4] pt-24"
    >
      <div class="space-y-8">
        <h2
          class="text-7xl font-black uppercase tracking-tighter leading-none italic text-[#0055A4]"
        >
          System <br />
          Purity.
        </h2>
        <p
          class="text-2xl font-black uppercase opacity-60 leading-relaxed max-w-md italic tracking-tight"
        >
          No organic curves. No shaded gradients. Just the absolute truth of financial data
          manifested through geometric order.
        </p>
        <div class="flex gap-4">
          <AppBadge variant="secondary">Fiscal/01</AppBadge>
          <AppBadge variant="secondary">Audit/02</AppBadge>
        </div>
      </div>
      <AppCard
        class="bg-gray-100 p-24 relative overflow-hidden group border-l-[12px] border-[#0055A4]"
      >
        <PieChart :size="120" stroke-width="0.5" class="opacity-10" />
        <p
          class="mt-12 text-xl font-black uppercase tracking-[0.3em] text-[#0055A4]/40 italic leading-loose"
        >
          Managed by the V-01 Protocol // 2026 Fiscal Cluster.
        </p>
      </AppCard>
    </section>
  </div>
</template>
