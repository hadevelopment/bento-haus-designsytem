<script setup lang="ts">
import { AppLayout, AppGrid, AppCard, AppButton } from '@/shared/ui'
import { Hash, Maximize2, Layers, Type, Palette } from 'lucide-vue-next'

const pillars = [
  {
    title: 'Bauhaus',
    concept: 'Form Follows Function',
    description: 'Rejecting the ornamental. Every element exists because it serves a purpose. Geometric purity over decorative clutter.',
    icon: Hash,
    color: '#E61D23', // Red
    rules: [
        'No rounded corners (0px radius).', 
        'Primary colors only (Red, Blue, Yellow).', 
        'Strict vertical/horizontal alignment.'
    ]
  },
  {
    title: 'Minimalism',
    concept: 'Less is More',
    description: 'Stripping away the non-essential to reveal the core essence of the interface. Clarity is the ultimate luxury.',
    icon: Type,
    color: '#1a1a1a', // Black
    rules: [
        'Uppercase bold typography.', 
        'No gradients or reflections.', 
        'Functional icons only.'
    ]
  },
  {
    title: 'Space Negative',
    concept: 'The Void as Content',
    description: 'Empty space is not wasted space. It is a structural tool used to guide the eye and create breathing room.',
    icon: Maximize2,
    color: '#0055A4', // Blue
    rules: [
        'Asymmetrical balance.', 
        'Massive margins between modules.', 
        'Intentional white space blocks.'
    ]
  }
]
</script>

<template>
  <div class="space-y-48">
    <!-- Philosophical Intro -->
    <header class="max-w-4xl space-y-12">
        <h1 class="text-9xl font-black uppercase tracking-tighter leading-[0.75]">The Three <br/> Pillars</h1>
        <div class="flex gap-4 items-center">
            <div class="h-1 w-24 bg-[#E61D23]"></div>
            <div class="h-1 w-24 bg-[#FFD200]"></div>
            <div class="h-1 w-24 bg-[#0055A4]"></div>
        </div>
        <p class="text-2xl font-black uppercase tracking-[0.2em] opacity-40 italic max-w-2xl leading-relaxed">
            A architectural methodology for modern digital systems.
        </p>
    </header>

    <!-- The 3 Pillars Section -->
    <section class="grid grid-cols-1 lg:grid-cols-3 gap-1 px-1 bg-primary border-y-2 border-primary">
        <div 
            v-for="pillar in pillars" 
            :key="pillar.title"
            class="bg-white p-12 lg:p-16 space-y-12 flex flex-col justify-between hover:bg-gray-50 transition-colors"
        >
            <div class="space-y-6">
                <component :is="pillar.icon" :size="48" :color="pillar.color" stroke-width="2.5" />
                <h2 class="text-5xl font-black uppercase tracking-tighter">{{ pillar.title }}</h2>
                <h3 class="text-xs font-black uppercase tracking-[0.5em] text-primary/40">{{ pillar.concept }}</h3>
                <p class="text-sm font-medium uppercase leading-relaxed opacity-60">{{ pillar.description }}</p>
            </div>

            <div class="space-y-4 pt-12 border-t border-primary/10">
                <div v-for="rule in pillar.rules" :key="rule" class="flex gap-4 items-center">
                    <div class="w-1.5 h-1.5 shrink-0" :style="{ backgroundColor: pillar.color }"></div>
                    <span class="text-[10px] font-black uppercase tracking-widest">{{ rule }}</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Visual Manifestation (Analysis) -->
    <section class="space-y-24">
        <h2 class="text-4xl font-black uppercase tracking-tighter border-b-2 border-primary pb-8">Visual Manifestation</h2>
        
        <AppGrid :cols="6" class="gap-12">
            <!-- Space Negative Demo -->
            <AppCard class="md:col-span-4 md:row-span-1 border-none bg-gray-50 flex items-center justify-center relative overflow-hidden h-[400px]">
                <div class="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center opacity-5 select-none pointer-events-none">
                    <span class="text-[300px] font-black uppercase">VOID</span>
                </div>
                <div class="z-10 text-center space-y-4">
                    <h3 class="text-2xl font-black uppercase italic">Structure in Absence</h3>
                    <p class="text-[10px] font-black uppercase tracking-widest opacity-40">This card is 80% empty by design.</p>
                </div>
            </AppCard>

            <AppCard variant="yellow" class="md:col-span-2 md:row-span-1 flex flex-col justify-between">
                <Layers :size="48" />
                <div class="space-y-2">
                    <h4 class="text-xl font-black uppercase">Hierarchy</h4>
                    <p class="text-xs font-medium uppercase opacity-80 italic">Color is information, not decoration.</p>
                </div>
            </AppCard>

            <!-- Bauhaus Demo -->
            <AppCard variant="red" class="md:col-span-1 h-full flex items-center justify-center">
                <span class="text-8xl font-black -rotate-90">V-01</span>
            </AppCard>

            <AppCard class="md:col-span-5 grid grid-cols-1 md:grid-cols-2 gap-12 p-24 items-center bg-[#1a1a1a] text-white">
                <div class="space-y-6">
                    <h3 class="text-5xl font-black uppercase tracking-tighter leading-none italic">Industrial <br/> Scalability</h3>
                    <p class="text-sm font-medium uppercase opacity-60 leading-relaxed">
                        The V-01 protocol ensures that as the system grows, the visual noise remains minimal. Every new component must justify its existence.
                    </p>
                </div>
                <div class="flex flex-col gap-4">
                    <AppButton class="bg-white text-black hover:bg-[#FFD200]" size="lg">Adopt Protocol</AppButton>
                    <AppButton variant="outline" class="border-white text-white hover:bg-white hover:text-black" size="lg">Technical Spec</AppButton>
                </div>
            </AppCard>
        </AppGrid>
    </section>

    <!-- Adopting the System -->
    <section class="p-24 bg-[#FFD200] space-y-12">
        <h2 class="text-6xl font-black uppercase tracking-tighter">Adopt the Vision</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-24">
            <div class="space-y-6 text-[#1a1a1a]">
                <p class="text-xl font-black uppercase leading-relaxed italic">
                    For developers: This is not just a UI library. It is a philosophy of rejection. Reject the unnecessary. Reject the curves. Reject the ambiguity.
                </p>
                <div class="space-y-4">
                    <p class="text-xs font-bold uppercase tracking-widest border-l-4 border-black pl-4">
                        1. Start with the Layout (The Grid is your god).
                    </p>
                    <p class="text-xs font-bold uppercase tracking-widest border-l-4 border-black pl-4">
                        2. Place Content as Blocks (Geometric purity).
                    </p>
                    <p class="text-xs font-bold uppercase tracking-widest border-l-4 border-black pl-4">
                        3. Kill the decorative (Is that icon necessary?).
                    </p>
                </div>
            </div>
            <div class="flex flex-col justify-between items-end text-right">
                <div class="space-y-2">
                    <span class="text-xs font-black uppercase tracking-widest underline decoration-4">Architectural Integrity</span>
                    <p class="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">System Release 2026 // Proto-V01</p>
                </div>
                <AppButton class="bg-black text-white px-12 py-6 text-xl" size="lg">Clone Repository</AppButton>
            </div>
        </div>
    </section>
  </div>
</template>
