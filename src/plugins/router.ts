import { createMemoryHistory, createRouter } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/patients',
  },
  {
    path: '/patients/:id',
    name: 'patient-detail',
    component: () => import('../components/Patients/DetailPatient.vue'),
  },
  {
    path: '/patients',
    name: 'patients',
    component: () => import('../components/Patients/ListPatients.vue'),
  },
]

export const router = createRouter({
  linkActiveClass: 'menu-active',
  history: createMemoryHistory(),
  routes,
})
