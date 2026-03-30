<script setup lang="ts">
import { AppGrid, AppCard, AppButton, AppBadge } from '@/shared/ui'
import {
  Building2,
  Terminal,
  LineChart,
  Palette,
  ArrowRight,
  ShieldCheck,
  Zap,
  Cpu,
  Sparkles,
} from 'lucide-vue-next'

const scenarios = [
  {
    title: 'CRM INTEL',
    subtitle: 'IA-POWERED ORCHESTRATION',
    description:
      'The master control center. Manage leads and projects through high-fidelity AI insights and bento-grid tracking.',
    icon: Sparkles,
    color: '#FFD200', // Yellow
    route: '/dashboard',
    benefits: ['AI Forecasting', 'Project Velocity', 'Automated CRM'],
  },
  {
    title: 'STUDIO V-01',
    subtitle: 'ARCHITECTURE & DESIGN',
    description:
      'Use the Massive Negative Space to highlight high-resolution renders and architectural projects.',
    icon: Palette,
    color: '#E61D23', // Red
    route: '/creative-studio',
    benefits: ['Image-first hierarchy', 'Minimalist typography', 'Asymmetrical grids'],
  },
  {
    title: 'DEV INFRA',
    subtitle: 'SYSTEM MONITORS & SAAS',
    description:
      'Transform complex logs and technical infrastructure into a clean Bauhaus-industrial dashboard.',
    icon: Terminal,
    color: '#1a1a1a', // Black
    route: '/dev-infra',
    benefits: ['High-contrast data', 'Geometric clarity', 'Fast cognitive load'],
  },
  {
    title: 'FINTECH CORE',
    subtitle: 'BANKING & ANALYTICS',
    description:
      'Structure financial data into Bento blocks. Manage transactions and portfolios with structural integrity.',
    icon: LineChart,
    color: '#0055A4', // Blue
    route: '/fintech',
    benefits: ['Data categorization', 'Security-first', 'Professional aesthetics'],
  },
  {
    title: 'IOT NETWORK',
    subtitle: 'SENSOR AUTOMATION',
    description:
      'Visualize real-time automation and IoT nodes using primary colors to denote system status.',
    icon: Cpu,
    color: '#FFD200', // Yellow
    route: '/industrial-iot',
    benefits: ['Status-based colors', 'Modular scaling', 'Robust interaction'],
  },
]
</script>

<template>
  <div class="space-y-32 px-12">
    <!-- Solutions Header (Industrial Header) -->
    <header class="max-w-6xl space-y-8 border-b-[12px] border-primary pb-16 px-8">
      <h1 class="text-[8rem] font-black uppercase tracking-tighter leading-[0.75] italic">
        Target <br />
        Solutions.
      </h1>
      <p
        class="text-2xl font-black uppercase tracking-[0.2em] text-[#1a1a1a] italic leading-relaxed max-w-4xl border-l-[16px] border-primary pl-12"
      >
        Where the Bauhaus V-01 protocol truly excels. Specialized industrial verticals built on a
        single geometric truth.
      </p>
    </header>

    <!-- Solutions Bento Grid (Masterclass) -->
    <AppGrid :cols="12" class="gap-12 mt-12">
      <AppCard
        v-for="(scene, idx) in scenarios"
        :key="scene.title"
        class="flex flex-col justify-between group min-h-[750px] border-[12px] border-primary relative overflow-hidden bg-white shadow-xl"
        :class="idx === 0 || idx === 1 ? 'col-span-12 lg:col-span-6' : 'col-span-12 lg:col-span-4'"
      >
        <div
          class="space-y-12 relative z-10 p-12 transition-transform group-hover:-translate-y-4 duration-500"
        >
          <div class="flex justify-between items-start border-b-4 border-primary/10 pb-8 mb-8">
            <component
              :is="scene.icon"
              :size="64"
              :style="{ color: scene.color }"
              stroke-width="2.5"
            />
            <div class="flex gap-3">
              <div
                v-for="i in 3"
                :key="i"
                class="w-3 h-3 border border-primary/20"
                :style="{ backgroundColor: i === 1 ? scene.color : '#f5f5f5' }"
              ></div>
            </div>
          </div>
          <div class="space-y-4">
            <h2 class="text-6xl font-black uppercase italic tracking-tighter leading-none">
              {{ scene.title }}
            </h2>
            <h3
              class="text-xs font-black uppercase tracking-[0.4em] text-primary italic leading-none opacity-60"
            >
              {{ scene.subtitle }}
            </h3>
          </div>
          <p
            class="text-xl font-black uppercase leading-relaxed text-[#1a1a1a] italic border-l-[12px] border-primary pl-8"
          >
            {{ scene.description }}
          </p>

          <div class="flex flex-wrap gap-3 pt-12 border-t-2 border-primary/5">
            <AppBadge
              v-for="benefit in scene.benefits"
              :key="benefit"
              variant="secondary"
              size="md"
              class="bg-gray-100 text-[10px] py-1 px-4 hover:bg-[#FFD200] transition-colors"
            >
              {{ benefit }}
            </AppBadge>
          </div>
        </div>

        <div class="relative z-10 p-8">
          <AppButton
            intent="primary"
            size="lg"
            :to="scene.route"
            :rightIcon="ArrowRight"
            class="w-full text-lg py-8 uppercase tracking-[0.2em] font-black"
            :style="{ backgroundColor: scene.color }"
          >
            Initialize Node
          </AppButton>
        </div>

        <!-- Background Decor Node -->
        <div
          class="absolute -right-16 -bottom-16 opacity-5 group-hover:opacity-10 transition-opacity"
        >
          <component :is="scene.icon" :size="400" stroke-width="0.5" />
        </div>
      </AppCard>
    </AppGrid>

    <!-- Final Strategic Call -->
    <section
      class="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center border-[12px] border-primary p-16 bg-gray-50 mt-24"
    >
      <div class="space-y-8">
        <h2 class="text-7xl font-black uppercase tracking-tighter leading-none italic">
          Universal <br />
          Applicability.
        </h2>
        <p
          class="text-xl font-black uppercase text-primary leading-relaxed max-w-xl italic tracking-tight"
        >
          Whether building the next fintech giant or a high-end designer studio, the V-01 protocol
          ensures your interface is timeless, functional, and premium.
        </p>
      </div>
      <AppCard
        variant="primary"
        class="p-16 space-y-8 bg-black text-white border-0 h-full flex flex-col justify-between"
      >
        <div class="space-y-6">
          <h3 class="text-3xl font-black uppercase italic leading-none">Custom Implementation?</h3>
          <p class="text-lg font-black uppercase text-white/90 italic leading-loose tracking-tight">
            Our design system is tailored for teams that reject the average. Let’s build your
            specific industry scenario under the Bauhaus core.
          </p>
        </div>
        <div class="flex gap-8 pt-6">
          <AppButton class="bg-[#FFD200] text-black hover:bg-white scale-110 px-8 py-4"
            >Request Demo</AppButton
          >
          <AppButton
            variant="outline"
            class="border-white text-white hover:bg-white hover:text-black hover:border-white px-8 py-4"
            >Architects</AppButton
          >
        </div>
      </AppCard>
    </section>
  </div>
</template>
e>
