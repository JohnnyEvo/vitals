import { createMemoryHistory, createRouter } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/patients',
  },
  {
    path: '/patients',
    name: 'patients',
    component: () => import('../components/Patients/ListPatients.vue'),
    meta: {
      title: 'Liste des patients',
    },
  },
  {
    path: '/patients/:id',
    name: 'patient-detail',
    component: () => import('../components/Patients/ListPatients.vue'), // Placeholder - à remplacer par PatientDetail.vue
    meta: {
      title: 'Détail du patient',
    },
  },
]

export const router = createRouter({
  linkActiveClass: 'menu-active',
  history: createMemoryHistory(),
  routes,
})

router.beforeEach((to, _from, next) => {
  const title = to.meta.title as string | undefined
  if (title) {
    document.title = `${title} - Vitals`
  }
  next()
})
