import { createMemoryHistory, createRouter } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/patients',
  },
  {
    path: '/patients/:id',
    name: 'patient-detail',
    component: () => import('../features/Patients/patient.vue'),
  },
  {
    path: '/patients',
    name: 'patients',
    component: () => import('../features/Patients/patients.vue'),
  },
]

export const router = createRouter({
  linkActiveClass: 'menu-active',
  history: createMemoryHistory(),
  routes,
})
