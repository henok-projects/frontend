import { createRouter, createWebHistory } from 'vue-router';
import LegacyClients from '@/components/LegacyClients.vue';
import NewClients from '@/components/NewClients.vue';

const routes = [
  { path: '/', component: LegacyClients },
  { path: '/new-clients', component: NewClients }
];

const router = createRouter({
 history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

export default router;
