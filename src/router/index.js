import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  // Hash režim je potrebný pre GitHub Pages (inak by obnovenie stránky hlásilo 404)
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: () => import('../views/HomeView.vue'),
      meta: { title: 'Dashboard' },
    },
    {
      path: '/akvarium/:id',
      name: 'aquarium-detail',
      component: () => import('../views/AquariumDetailView.vue'),
      props: true,
      meta: { title: 'Detail akvária' },
    },
    {
      path: '/obyvatelia',
      name: 'inhabitants',
      component: () => import('../views/InhabitantsView.vue'),
      meta: { title: 'Obyvatelia' },
    },
    {
      path: '/druhy',
      name: 'species',
      component: () => import('../views/SpeciesView.vue'),
      meta: { title: 'Katalóg druhov' },
      // Vnorená cesta: detail druhu sa vykreslí v <RouterView> vnútri SpeciesView
      children: [
        {
          path: ':slug',
          name: 'species-detail',
          component: () => import('../views/SpeciesDetailView.vue'),
          props: true,
          meta: { title: 'Detail druhu' },
        },
      ],
    },
    {
      path: '/merania',
      name: 'measurements',
      component: () => import('../views/MeasurementsView.vue'),
      meta: { title: 'Meranie vody' },
    },
    {
      path: '/udrzba',
      name: 'tasks',
      component: () => import('../views/TasksView.vue'),
      meta: { title: 'Údržba' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: { title: 'Stránka nenájdená' },
    },
  ],
})

// Po každej navigácii nastavíme názov záložky podľa meta.title
router.afterEach((to) => {
  const title = to.meta.title
  document.title = title ? `${title} | AquaLog` : 'AquaLog'
})

export default router
