import { createMemoryHistory, createRouter } from 'vue-router'

import ListPatients from '../components/Patients/ListPatients.vue'

const routes = [{ path: '/', component: ListPatients, alias: '/patients' }]

export const router = createRouter({
  linkActiveClass: 'menu-active',
  history: createMemoryHistory(),
  routes,
})
