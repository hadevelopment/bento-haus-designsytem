import { createRouter, createWebHistory } from 'vue-router'

// === CORE PAGES ===
import LandingPage       from '@/pages/LandingPage.vue'
import PhilosophyPage    from '@/pages/PhilosophyPage.vue'
import ComponentsPage    from '@/pages/ComponentsPage.vue'
import UseCasesPage      from '@/pages/UseCasesPage.vue'

// === USE CASES ===
import CRMDashboard         from '@/pages/CRMDashboard.vue'
import EcommercePage        from '@/pages/EcommercePage.vue'
import ProjectsPage         from '@/pages/ProjectsPage.vue'
import FintechPage          from '@/pages/FintechPage.vue'
import CreativeStudioPage   from '@/pages/CreativeStudioPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: () => ({ top: 0, behavior: 'smooth' }),
  routes: [
    // ── Core ──────────────────────────────────────────
    {
      path: '/',
      name: 'landing',
      component: LandingPage,
    },
    {
      path: '/philosophy',
      name: 'philosophy',
      component: PhilosophyPage,
    },
    {
      path: '/components',
      name: 'components',
      component: ComponentsPage,
    },
    {
      path: '/use-cases',
      name: 'use-cases',
      component: UseCasesPage,
    },

    // ── Use Cases ─────────────────────────────────────
    {
      path: '/use-cases/crm',
      name: 'crm',
      component: CRMDashboard,
    },
    {
      path: '/use-cases/ecommerce',
      name: 'ecommerce',
      component: EcommercePage,
    },
    {
      path: '/use-cases/projects',
      name: 'projects',
      component: ProjectsPage,
    },
    {
      path: '/use-cases/fintech',
      name: 'fintech',
      component: FintechPage,
    },
    {
      path: '/use-cases/creative',
      name: 'creative',
      component: CreativeStudioPage,
    },

    // ── Legacy Redirects ──────────────────────────────
    { path: '/dashboard',       redirect: '/use-cases/crm' },
    { path: '/solutions',       redirect: '/use-cases' },
    { path: '/style-guide',     redirect: '/philosophy' },
    { path: '/docs',            redirect: '/components' },
    { path: '/fintech',         redirect: '/use-cases/fintech' },
    { path: '/creative-studio', redirect: '/use-cases/creative' },
    { path: '/dev-infra',       redirect: '/use-cases/projects' },
    { path: '/industrial-iot',  redirect: '/use-cases/crm' },
  ],
})

export default router
