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
import {
  BookOpen,
  Code,
  Palette,
  Terminal,
  ArrowRight,
  ShieldCheck,
  Zap,
  Box,
  Layout,
  MousePointer2,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Settings,
  Mail,
  User,
} from 'lucide-vue-next'

const categories = [
  { value: 'architecture', label: 'Architecture' },
  { value: 'tokens', label: 'Design Tokens' },
  { value: 'api', label: 'Component API' },
  { value: 'a11y', label: 'Accessibility Audit' },
]

interface ComponentSpec {
  n: string
  d: string
  p: string[][]
  s: string
  e: string
}

const componentsByTab: Record<string, ComponentSpec[]> = {
  api: [
    {
      n: 'AppButton',
      d: 'Industrial action node. All intents follow Bauhaus semantics.',
      p: [
        ['intent', 'Primary | Outline | Ghost', 'Primary'],
        ['size', 'SM | MD | LG | ICON', 'MD'],
        ['leftIcon / rightIcon', 'Lucide Component', 'null'],
      ],
      s: 'Default (Label), Icons',
      e: 'click',
    },
    {
      n: 'AppBadge',
      d: 'Semantic status signal node.',
      p: [
        ['variant', 'Default | Secondary | Yellow | Destructive | Red | Blue', 'Default'],
        ['size', 'SM | MD', 'MD'],
      ],
      s: 'Default (Status Text)',
      e: 'none',
    },
    {
      n: 'AppCard',
      d: 'Geometric carrier node. Standard 8px border.',
      p: [
        ['variant', 'Outline | Primary | Red | Blue | Yellow | Default', 'Default'],
        ['hover', 'Boolean (Logic Shift)', 'True'],
        ['class', 'CSS String', 'null'],
      ],
      s: 'Default (Content Node)',
      e: 'click (if hover active)',
    },
    {
      n: 'AppInput',
      d: 'Master data entry node with focus isolation.',
      p: [
        ['label', 'String (Label Node)', 'null'],
        ['modelValue', 'String', 'null'],
        ['error', 'String (Alert State)', 'null'],
        ['leftIcon', 'Lucide Component', 'null'],
      ],
      s: 'None',
      e: 'update:modelValue',
    },
    {
      n: 'AppDropdown',
      d: 'Cluster selector menu using Radix-vue.',
      p: [
        ['items', 'Array<{label, icon, variant, onClick}>', 'Required'],
        ['label', 'String', 'null'],
      ],
      s: 'trigger (Custom Actor)',
      e: 'item.onClick',
    },
    {
      n: 'AppModal',
      d: 'Overlay orchestration for high-risk operations.',
      p: [
        ['title', 'String', 'null'],
        ['triggerText', 'String', 'null'],
        ['triggerVariant', 'Intent Literal', 'Primary'],
      ],
      s: 'Default (Body), trigger (Button), footer',
      e: 'none',
    },
    {
      n: 'AppGrid',
      d: 'Orchestration grid based on 12-column logic.',
      p: [
        ['cols', '1 | 2 | 3 | 4 | 6 | 12', '4'],
        ['gap', '2 | 4 | 6 | 8 | 12', '6'],
      ],
      s: 'Default (Grid Items)',
      e: 'none',
    },
    {
      n: 'AppTabs',
      d: 'Hierarchical node navigation mapping slots to values.',
      p: [
        ['items', 'Array<{value, label}>', 'Required'],
        ['defaultValue', 'String', 'items[0]'],
      ],
      s: '[TabValue] (Dynamic Content Slots)',
      e: 'update:modelValue (implicit)',
    },
    {
      n: 'AppAvatar',
      d: 'Identity node for cluster personnel.',
      p: [
        ['fallback', 'String (2 Chars)', 'Required'],
        ['size', 'SM | MD | LG', 'MD'],
        ['src', 'URL String', 'null'],
      ],
      s: 'None',
      e: 'none',
    },
    {
      n: 'AppLayout',
      d: 'Master structural carrier with header/footer slots.',
      p: [['slots', 'Header | Footer | Default', 'null']],
      s: 'header, footer, default (Main View)',
      e: 'none',
    },
  ],
}

const dropdownItems = [
  { label: 'Edit Node', icon: Settings, onClick: () => {} },
  { label: 'System Logs', icon: Terminal, onClick: () => {} },
  { label: 'Purge Sync', icon: Zap, variant: 'danger' as const, onClick: () => {} },
]
</script>

<template>
  <div class="space-y-32">
    <header class="border-b-[12px] border-primary pb-16 px-12 space-y-4">
      <div class="flex items-center gap-4">
        <AppBadge variant="destructive">V-01 PROTOCOL</AppBadge>
        <span class="text-[10px] font-black uppercase tracking-[0.5em] opacity-40 italic"
          >System Documentation</span
        >
      </div>
      <h1 class="text-[8rem] font-black uppercase tracking-tighter leading-[0.8] italic">
        Technical <br />
        Library
      </h1>
      <p
        class="text-2xl font-black uppercase tracking-widest text-[#1a1a1a]/40 max-w-4xl leading-relaxed italic border-l-[12px] border-primary pl-12"
      >
        The definitive source of structural truth. Form follows function. Economy of means.
        Geometric purity.
      </p>
    </header>

    <AppTabs :items="categories" default-value="architecture">
      <!-- 01: Architecture -->
      <template #architecture>
        <AppGrid :cols="2" class="gap-24 mt-16">
          <div class="space-y-16">
            <div
              v-for="concept in [
                {
                  t: '01 / Modular Logic',
                  d: 'All components are discrete geometric units. No implicit margins. Spacing is delegated to the AppGrid orchestration.',
                },
                {
                  t: '02 / Structural Integrity',
                  d: 'Borders are the master material. 4px and 8px strokes define the hierarchy. Radii are strictly 0px.',
                },
                {
                  t: '03 / Semantic Color',
                  d: 'Color is never decorative. Red is Alert. Yellow is Attention. Blue is System Sync. Black is Structure.',
                },
              ]"
              :key="concept.t"
              class="space-y-4"
            >
              <h3 class="text-5xl font-black uppercase italic tracking-tighter leading-none">
                {{ concept.t }}
              </h3>
              <p
                class="text-sm font-black uppercase tracking-widest opacity-40 leading-relaxed italic max-w-md"
              >
                {{ concept.d }}
              </p>
            </div>
          </div>
          <div
            class="bg-gray-50 border-[8px] border-primary p-12 flex flex-col justify-between h-[500px]"
          >
            <div class="flex justify-between items-start">
              <h4 class="text-3xl font-black uppercase italic">
                Master Grid <br />
                Blueprint
              </h4>
              <Layout :size="48" stroke-width="2.5" />
            </div>
            <div class="grid grid-cols-4 grid-rows-4 h-64 gap-1 border-2 border-primary/10">
              <div
                v-for="i in 16"
                :key="i"
                class="border border-primary/5 hover:bg-primary/5 transition-colors"
              ></div>
            </div>
            <p class="text-[9px] font-black uppercase tracking-[0.3em] opacity-30 italic">
              Grid: 12-Column / 8px Gutter / Zero Variance.
            </p>
          </div>
        </AppGrid>
      </template>

      <!-- 02: Design Tokens -->
      <template #tokens>
        <div class="mt-16 space-y-24">
          <AppGrid :cols="4" class="gap-12">
            <div
              v-for="color in [
                { n: 'Heritage Red', h: '#E61D23', t: '--destructive' },
                { n: 'Construct Blue', h: '#0055A4', t: '--info' },
                { n: 'Signal Yellow', h: '#FFD200', t: '--warning' },
                { n: 'Pure Carbon', h: '#1A1A1A', t: '--primary' },
              ]"
              :key="color.n"
              class="space-y-6"
            >
              <div
                class="aspect-square border-4 border-primary"
                :style="{ backgroundColor: color.h }"
              ></div>
              <div class="space-y-1">
                <h4 class="text-xl font-black uppercase italic tracking-tighter">{{ color.n }}</h4>
                <code class="text-[10px] bg-gray-100 p-1 block border-l-4 border-primary">{{
                  color.h
                }}</code>
                <span class="text-[9px] font-black uppercase opacity-40">{{ color.t }}</span>
              </div>
            </div>
          </AppGrid>

          <div class="border-t-4 border-primary pt-12">
            <h3 class="text-4xl font-black uppercase italic tracking-tighter mb-12">
              Industrial Geometry
            </h3>
            <AppGrid :cols="3" class="gap-12">
              <div
                v-for="token in [
                  { l: 'Master Radius', v: '0px', d: 'Total rejection of organic curves.' },
                  {
                    l: 'Unit Spacing',
                    v: '8px',
                    d: 'Base module for all vertical/horizontal offsets.',
                  },
                  {
                    l: 'Stroke Weight',
                    v: '4px / 8px / 12px',
                    d: 'Standardized hierarchical borders.',
                  },
                ]"
                :key="token.l"
                class="bg-gray-50 p-8 border-l-8 border-primary space-y-4"
              >
                <span class="text-[10px] font-black uppercase tracking-widest opacity-40">{{
                  token.l
                }}</span>
                <div class="text-4xl font-black italic tracking-tighter">{{ token.v }}</div>
                <p class="text-[9px] font-black uppercase opacity-60 leading-relaxed italic">
                  {{ token.d }}
                </p>
              </div>
            </AppGrid>
          </div>
        </div>
      </template>

      <!-- 03: Component API -->
      <template #api>
        <div class="mt-16 space-y-32">
          <section
            v-for="comp in componentsByTab['api']"
            :key="comp.n"
            class="space-y-12 border-b-8 border-primary pb-24"
          >
            <div class="grid grid-cols-12 gap-12">
              <!-- Info & Spec -->
              <div
                class="col-span-12 lg:col-span-8 space-y-8 p-8 bg-white border-[8px] border-primary/5"
              >
                <div class="flex justify-between items-end border-b-4 border-primary/5 pb-4">
                  <h2 class="text-5xl font-black uppercase italic tracking-tighter leading-none">
                    {{ comp.n }}
                  </h2>
                  <span class="text-xs font-black uppercase opacity-40 tracking-[0.5em] italic"
                    >V-1.0</span
                  >
                </div>
                <p
                  class="text-lg font-black uppercase opacity-60 italic max-w-2xl border-l-[12px] border-primary pl-8"
                >
                  {{ comp.d }}
                </p>

                <div class="mt-8 overflow-x-auto">
                  <table
                    class="w-full text-left font-black uppercase text-[11px] tracking-widest border-collapse"
                  >
                    <thead class="bg-primary text-white">
                      <tr>
                        <th class="p-4 border-2 border-primary">Property</th>
                        <th class="p-4 border-2 border-primary">Type / Nodes</th>
                        <th class="p-4 border-2 border-primary">Default</th>
                        <th class="p-4 border-2 border-primary">Slots</th>
                        <th class="p-4 border-2 border-primary">Events</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="(prop, i) in comp.p" :key="i" class="border-y-2 border-primary/5">
                        <td class="p-4 bg-gray-50/50 border-x-2 border-primary/5 italic">
                          {{ prop[0] }}
                        </td>
                        <td class="p-4 border-x-2 border-primary/5">{{ prop[1] }}</td>
                        <td class="p-4 border-x-2 border-primary/5 opacity-40">{{ prop[2] }}</td>
                        <td
                          v-if="i === 0"
                          :rowspan="comp.p.length"
                          class="p-4 border-x-2 border-primary/5 text-[9px] opacity-60 italic"
                        >
                          {{ comp.s }}
                        </td>
                        <td
                          v-if="i === 0"
                          :rowspan="comp.p.length"
                          class="p-4 border-x-2 border-primary/5 text-[9px] opacity-60 italic"
                        >
                          {{ comp.e }}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <!-- Live Preview (Structural Manifestation) -->
              <div
                class="col-span-12 lg:col-span-4 bg-gray-50 border-4 border-dashed border-primary/20 p-8 flex flex-col justify-center items-center gap-8 min-h-[300px]"
              >
                <span class="text-[9px] font-black uppercase tracking-[0.3em] opacity-30 italic"
                  >Live Manifestation</span
                >

                <div v-if="comp.n === 'AppButton'" class="flex gap-4">
                  <AppButton intent="primary" size="lg">Initialize</AppButton>
                  <AppButton intent="outline">Audit</AppButton>
                </div>
                <div v-if="comp.n === 'AppBadge'" class="flex gap-4">
                  <AppBadge variant="destructive">Alert</AppBadge>
                  <AppBadge variant="warning">Sync</AppBadge>
                </div>
                <div v-if="comp.n === 'AppCard'" class="w-full">
                  <AppCard variant="blue" class="h-32 flex items-center justify-center font-black"
                    >Geometric Carrier</AppCard
                  >
                </div>
                <div v-if="comp.n === 'AppInput'" class="w-full space-y-4">
                  <AppInput label="System ID" placeholder="V-01-XXXX" />
                </div>
                <div v-if="comp.n === 'AppDropdown'">
                  <AppDropdown :items="dropdownItems" />
                </div>
                <div v-if="comp.n === 'AppModal'">
                  <AppModal title="Structural Audit" trigger-text="Execute Overlay" />
                </div>
                <div v-if="comp.n === 'AppGrid'">
                  <AppGrid :cols="4" class="h-24 w-full bg-primary/10 border-2 border-primary/20">
                    <div
                      v-for="i in 4"
                      :key="i"
                      class="border border-primary/10 flex items-center justify-center text-[10px] font-black italic opacity-20"
                    >
                      N{{ i }}
                    </div>
                  </AppGrid>
                </div>
                <div v-if="comp.n === 'AppAvatar'">
                  <AppAvatar fallback="WG" size="lg" class="border-4 border-primary" />
                </div>

                <span
                  v-if="['AppTabs', 'AppLayout'].includes(comp.n)"
                  class="text-[9px] font-black uppercase opacity-40 italic"
                  >Structuralcarrier Component</span
                >
              </div>
            </div>
          </section>
        </div>
      </template>

      <!-- 04: Accessibility Audit -->
      <template #a11y>
        <AppGrid :cols="2" class="gap-24 mt-16">
          <AppCard variant="red" class="space-y-8 p-12">
            <div class="flex items-center gap-4">
              <AlertCircle :size="32" class="text-white" />
              <h3 class="text-3xl font-black uppercase italic">High Risk Nodes</h3>
            </div>
            <p class="text-sm font-black uppercase opacity-80 leading-loose italic">
              The following contrast scenarios fail WCAG 2.1 AAA. Use with extreme caution in
              industrial dashboards where safety-critical data is presented.
            </p>
            <div class="space-y-4 pt-6">
              <div class="bg-[#0055A4] text-black h-12 flex items-center justify-center font-black">
                FAIL: Black on Blue (1.8:1)
              </div>
              <div class="bg-[#E61D23] text-black h-12 flex items-center justify-center font-black">
                FAIL: Black on Red (2.1:1)
              </div>
            </div>
          </AppCard>

          <AppCard class="space-y-8 p-12 bg-gray-50 border-double border-8 border-primary/20">
            <div class="flex items-center gap-4">
              <CheckCircle2 :size="32" class="text-primary" />
              <h3 class="text-3xl font-black uppercase italic">Certified Flows</h3>
            </div>
            <p class="text-sm font-black uppercase opacity-60 leading-loose italic">
              Optimized paths for structural clarity and industrial compliance.
            </p>
            <ul class="space-y-4 text-[11px] font-black uppercase tracking-widest">
              <li class="flex items-center gap-4 border-b border-primary/10 pb-2">
                <div class="w-4 h-4 bg-primary"></div>
                Strict Focus Outlines Active
              </li>
              <li class="flex items-center gap-4 border-b border-primary/10 pb-2">
                <div class="w-4 h-4 bg-primary"></div>
                ARIA-Level 01 Integration
              </li>
              <li class="flex items-center gap-4 border-b border-primary/10 pb-2">
                <div class="w-4 h-4 bg-primary"></div>
                Semantic Labeling Protocol
              </li>
            </ul>
          </AppCard>
        </AppGrid>
      </template>
    </AppTabs>
  </div>
</template>
