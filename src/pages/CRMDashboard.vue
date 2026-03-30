<script setup lang="ts">
import { ref } from 'vue'
import {
  AppGrid,
  AppCard,
  AppButton,
  AppInput,
  AppDropdown,
  AppTabs,
  AppBadge,
  AppAvatar,
  AppModal,
} from '@/shared/ui'
import {
  Sparkles,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Bot,
  ArrowLeft,
  Mail,
  Phone,
  Layout,
  Activity,
  Zap,
  ShieldCheck,
} from 'lucide-vue-next'

const aiPrompt = ref('')
const activeFilter = ref('All Projects')

const tabItems = [
  { value: 'overview', label: 'Overview' },
  { value: 'audit', label: 'Full Audit' },
  { value: 'team', label: 'Team Node' },
]

const projects = [
  {
    id: 'PRJ-101',
    name: 'Bauhaus Identity',
    status: 'In Progress',
    progress: 65,
    aiScore: 92,
    badge: 'default' as const,
  },
  {
    id: 'PRJ-102',
    name: 'Industrial IOT Hub',
    status: 'Analysis',
    progress: 12,
    aiScore: 78,
    badge: 'secondary' as const,
  },
  {
    id: 'PRJ-103',
    name: 'Fintech V-01 Core',
    status: 'Review',
    progress: 95,
    aiScore: 98,
    badge: 'warning' as const,
  },
  {
    id: 'PRJ-104',
    name: 'Geometric Pattern Gen',
    status: 'Alert',
    progress: 5,
    aiScore: 84,
    badge: 'destructive' as const,
  },
]

const teamMembers = [
  { n: 'Walter Gropius', r: 'Lead Architect', i: 'WG' },
  { n: 'Mies van der Rohe', r: 'Structural Engineer', i: 'MR' },
  { n: 'Anni Albers', r: 'UI/UX Artisan', i: 'AA' },
]

const aiInsights = [
  {
    title: 'Project/V-01 Velocity',
    msg: 'System predicts completion 4 days ahead.',
    type: 'positive',
  },
]
</script>

<template>
  <div class="space-y-48">
    <!-- IA CRM Header (Radical Header) -->
    <header
      class="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 border-b-[12px] border-primary pb-16"
    >
      <div class="space-y-6">
        <AppButton
          to="/solutions"
          intent="ghost"
          size="sm"
          :leftIcon="ArrowLeft"
          class="px-0 opacity-40 hover:opacity-100"
          >Solutions Hub</AppButton
        >
        <h1 class="text-[12rem] font-black uppercase tracking-tighter leading-[0.8] italic">
          CRM <br />
          INTEL
        </h1>
        <div class="flex items-center gap-6 pt-4">
          <AppBadge variant="destructive">IA Active</AppBadge>
          <span class="text-[11px] font-black uppercase tracking-[0.5em] opacity-40 italic"
            >Industrial Cluster Control</span
          >
        </div>
      </div>
      <div class="w-full lg:max-w-md space-y-8">
        <AppInput v-model="aiPrompt" placeholder="IA System Command.." :leftIcon="Sparkles" />
        <div
          class="flex justify-between items-center text-[10px] font-black uppercase tracking-widest opacity-30 italic"
        >
          <span class="flex items-center gap-2"><Clock :size="12" /> Latency: 4ms</span>
          <span class="flex items-center gap-2 pr-4"><ShieldCheck :size="12" /> V-01 SECURE</span>
        </div>
      </div>
    </header>

    <!-- Master Bento Grid (Refined Precision) -->
    <AppGrid :cols="12" class="gap-12">
      <!-- Key Nodes -->
      <div class="col-span-12 lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div
          v-for="stat in [
            { l: 'Projects', v: '04' },
            { l: 'Velocity', v: '92%' },
            { l: 'Quality', v: 'V-01' },
            { l: 'Nodes', v: '14' },
          ]"
          :key="stat.l"
          class="bg-gray-50 border-8 border-primary p-8 flex flex-col justify-between aspect-square group"
        >
          <span class="text-[10px] font-black uppercase tracking-widest opacity-30 italic">{{
            stat.l
          }}</span>
          <div
            class="text-7xl font-black italic tracking-tighter transition-transform group-hover:-translate-y-2"
          >
            {{ stat.v }}
          </div>
        </div>
      </div>

      <!-- AI Core (No Noise) -->
      <AppCard
        variant="primary"
        class="col-span-12 lg:col-span-4 bg-[#1a1a1a] text-white flex flex-col justify-between p-12 border-0"
      >
        <div class="flex justify-between items-start border-b border-white/20 pb-4">
          <h3 class="text-3xl font-black uppercase italic tracking-tighter">AI Node</h3>
          <Zap :size="24" class="text-[#FFD200]" />
        </div>
        <div class="space-y-12 py-12">
          <div v-for="insight in aiInsights" :key="insight.title" class="space-y-4">
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 bg-[#FFD200]"></div>
              <span class="text-[10px] font-black uppercase tracking-widest opacity-40 italic">{{
                insight.title
              }}</span>
            </div>
            <p class="text-2xl font-black uppercase tracking-tight italic">{{ insight.msg }}</p>
          </div>
        </div>
        <AppButton intent="primary" size="lg" class="bg-[#FFD200] text-black w-full border-0"
          >Re-Optimize</AppButton
        >
      </AppCard>

      <!-- Main Logic Tracking -->
      <div class="col-span-12 lg:col-span-9">
        <AppTabs :items="tabItems" default-value="overview">
          <template #overview>
            <div class="overflow-x-auto mt-12 bg-white border-8 border-primary">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-primary text-white">
                    <th
                      class="p-6 text-[11px] font-black uppercase tracking-widest italic border-r border-white/10"
                    >
                      ID
                    </th>
                    <th
                      class="p-6 text-[11px] font-black uppercase tracking-widest italic border-r border-white/10"
                    >
                      Project Name
                    </th>
                    <th
                      class="p-6 text-[11px] font-black uppercase tracking-widest italic border-r border-white/10"
                    >
                      Cycle
                    </th>
                    <th
                      class="p-6 text-[11px] font-black uppercase tracking-widest italic text-right"
                    >
                      Score
                    </th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-primary/10">
                  <tr
                    v-for="p in projects"
                    :key="p.id"
                    class="group hover:bg-gray-50 transition-colors"
                  >
                    <td class="p-8 text-xs font-black italic border-r border-primary/10">
                      {{ p.id }}
                    </td>
                    <td class="p-8 border-r border-primary/10">
                      <div
                        class="font-black uppercase tracking-tighter text-2xl group-hover:text-[#E61D23] transition-colors leading-none mb-2"
                      >
                        {{ p.name }}
                      </div>
                      <div class="w-full bg-primary/5 h-2">
                        <div class="bg-primary h-full" :style="{ width: p.progress + '%' }"></div>
                      </div>
                    </td>
                    <td class="p-8 border-r border-primary/10 text-center">
                      <AppBadge :variant="p.badge" size="sm" class="w-full justify-center">{{
                        p.status
                      }}</AppBadge>
                    </td>
                    <td
                      class="p-8 text-right font-black italic text-2xl opacity-40 group-hover:opacity-100 transition-opacity"
                    >
                      {{ p.aiScore }}%
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </template>
        </AppTabs>
      </div>

      <!-- System Team Node -->
      <AppCard
        class="col-span-12 lg:col-span-3 flex flex-col justify-between p-12 bg-gray-50 border-8 border-primary"
      >
        <div class="space-y-12">
          <h3
            class="text-3xl font-black uppercase italic tracking-tighter border-b-4 border-primary pb-4"
          >
            Teams
          </h3>
          <div class="space-y-8">
            <div
              v-for="member in teamMembers"
              :key="member.n"
              class="flex gap-6 items-center group"
            >
              <AppAvatar :fallback="member.i" size="md" class="border-4 border-primary" />
              <div class="flex-1">
                <h4 class="text-sm font-black uppercase italic leading-none">{{ member.n }}</h4>
                <p class="text-[9px] font-black uppercase opacity-40 tracking-widest mt-2">
                  {{ member.r }}
                </p>
              </div>
            </div>
          </div>
        </div>
        <AppButton intent="primary" size="lg" class="mt-12 rounded-none uppercase tracking-widest"
          >Add Node</AppButton
        >
      </AppCard>
    </AppGrid>

    <!-- Zero Tolerance Footer Logic -->
    <section class="border-t-[12px] border-primary pt-24 grid grid-cols-1 md:grid-cols-3 gap-24">
      <div
        v-for="note in [
          {
            t: '01 / IA Sync',
            d: 'Zero latency in structural verification. All bento nodes are cryptographically aligned.',
          },
          {
            t: '02 / Logic Flow',
            d: 'Dependency routing follows the V-01 high-velocity protocol.',
          },
          { t: '03 / Secure Hub', d: 'Master control node encrypted with Geometric Order.' },
        ]"
        :key="note.t"
        class="space-y-4"
      >
        <h5
          class="text-3xl font-black uppercase italic tracking-tighter underline underline-offset-8"
        >
          {{ note.t }}
        </h5>
        <p class="text-[10px] font-black uppercase opacity-40 leading-relaxed italic">
          {{ note.d }}
        </p>
      </div>
    </section>
  </div>
</template>
