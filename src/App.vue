<script setup lang="ts">
import { RouterView, RouterLink, useRoute } from 'vue-router'
import { AppLayout, AppButton, AppDropdown, AppBadge, AppAvatar } from '@/shared/ui'
import { User, ChevronDown, Settings, LogOut, Hash } from 'lucide-vue-next'

const route = useRoute()

const navLinks = [
  { t: 'Manifesto', path: '/philosophy', name: 'philosophy', accent: 'primary' },
  { t: 'Components', path: '/components', name: 'components', accent: 'secondary' },
  { t: 'Use Cases', path: '/use-cases', name: 'use-cases', accent: 'tertiary' },
]

const isUseCaseRoute = (name: string) =>
  ['use-cases', 'crm', 'ecommerce', 'projects', 'fintech', 'creative'].includes(String(route.name))
</script>

<template>
  <AppLayout :glass="true" :bento="true">
    <!-- ── Header ─────────────────────────────────────── -->
    <template #header>
      <!-- Logo / Brand -->
      <RouterLink to="/" class="flex items-center gap-3 group shrink-0">
        <div
          class="w-8 h-8 bg-primary flex items-center justify-center rounded-[var(--radius-md)] group-hover:bg-secondary transition-colors duration-300"
        >
          <Hash :size="16" class="text-white" stroke-width="3" />
        </div>
        <div>
          <span
            class="text-sm font-black uppercase tracking-[-0.02em] leading-none block"
            style="font-family: var(--font-display)"
            >Bauhaus-UI</span
          >
          <span
            class="text-[9px] font-bold uppercase tracking-[0.15em] text-on-surface-variant leading-none block"
            >V-02 Bento</span
          >
        </div>
      </RouterLink>

      <!-- Nav — 3 items, maximum clarity -->
      <nav class="hidden md:flex items-center gap-1">
        <RouterLink
          v-for="link in navLinks"
          :key="link.t"
          :to="link.path"
          class="relative px-4 py-2 text-[11px] font-black uppercase tracking-[0.12em] transition-all duration-200 rounded-[var(--radius-md)]"
          :class="[
            route.name === link.name ||
            (link.name === 'use-cases' && isUseCaseRoute(String(route.name)))
              ? 'text-on-surface bg-surface-container'
              : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container',
          ]"
        >
          {{ link.t }}
          <!-- Active indicator dot -->
          <span
            v-if="
              route.name === link.name ||
              (link.name === 'use-cases' && isUseCaseRoute(String(route.name)))
            "
            class="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
            :class="{
              'bg-primary': link.accent === 'primary',
              'bg-secondary': link.accent === 'secondary',
              'bg-tertiary': link.accent === 'tertiary',
            }"
          />
        </RouterLink>
      </nav>

      <!-- User actions -->
      <div class="flex items-center gap-3">
        <AppBadge variant="selected" class="hidden sm:flex">V-02 Active</AppBadge>

        <AppDropdown
          :items="[
            { label: 'Profile', icon: User, onClick: () => {} },
            { label: 'Settings', icon: Settings, onClick: () => {} },
            { label: 'Logout', icon: LogOut, variant: 'danger' as const, onClick: () => {} },
          ]"
        >
          <template #trigger>
            <AppAvatar fallback="WG" size="sm" shape="bento" color="dark" class="cursor-pointer" />
          </template>
        </AppDropdown>
      </div>
    </template>

    <!-- Main Content Rendering (Industrial Transitions) -->
    <RouterView v-slot="{ Component }">
      <transition
        mode="out-in"
        enter-active-class="transform transition-all duration-700 ease-out"
        enter-from-class="opacity-0 translate-y-12 blur-sm"
        enter-to-class="opacity-100 translate-y-0 blur-0"
        leave-active-class="transform transition-all duration-500 ease-in"
        leave-from-class="opacity-100 translate-y-0 blur-0"
        leave-to-class="opacity-0 -translate-y-12 blur-sm"
      >
        <component :is="Component" />
      </transition>
    </RouterView>

    <!-- Footer Section (Bible Standards) -->
    <template #footer>
      <div
        class="grid grid-cols-1 md:grid-cols-3 gap-24 pt-24 border-t-[12px] border-primary pb-12 items-start"
      >
        <div class="space-y-8">
          <h4 class="text-4xl font-black uppercase italic tracking-tighter">Studio/V-01</h4>
          <p
            class="text-[11px] font-black uppercase tracking-[0.4em] opacity-30 leading-loose italic"
          >
            Industrial Library for Vue 3.<br />
            Built on Geometric Purity.<br />
            Protocol Version 1.0.42.
          </p>
        </div>
        <div class="flex flex-col gap-6 uppercase font-black text-[12px] tracking-[0.3em] italic">
          <a href="#" class="hover:text-[#E61D23] transition-colors flex items-center gap-4">
            <ShieldCheck :size="20" /> Technical Documentation
          </a>
          <a href="#" class="hover:text-[#0055A4] transition-colors flex items-center gap-4">
            <Layout :size="20" /> Layout Strategies
          </a>
          <a href="#" class="hover:text-[#FFD200] transition-colors flex items-center gap-4">
            <Zap :size="20" /> System Governance
          </a>
        </div>
        <div class="flex flex-col items-end gap-6">
          <div class="flex items-center gap-4">
            <Bot :size="24" class="opacity-20" />
            <span class="text-[10px] font-black uppercase tracking-widest opacity-20 italic"
              >IA Monitored System</span
            >
          </div>
          <span class="text-[10px] font-black uppercase tracking-[0.2em] opacity-20"
            >© 2026 ARCHITECTS OF THE VOID</span
          >
        </div>
      </div>
    </template>
  </AppLayout>
</template>

<style>
/* Global Transitions */
body {
  overflow-x: hidden;
  scroll-behavior: smooth;
  background-color: #fdfdfd;
}

/* Custom Bauhaus Text Selection */
::selection {
  background-color: #ffd200;
  color: #1a1a1a;
}

/* Scrollbar Protocol */
::-webkit-scrollbar {
  width: 12px;
}
::-webkit-scrollbar-track {
  background: #f1f1f1;
}
::-webkit-scrollbar-thumb {
  background: #1a1a1a;
  border-radius: 0;
}
::-webkit-scrollbar-thumb:hover {
  background: #e61d23;
}
</style>
