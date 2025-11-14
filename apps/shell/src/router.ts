import { createRouter, createWebHistory } from 'vue-router';

import TestModule from './views/TestModule.vue';

const routes = [
  {
    path: '/',
    name: 'homePage',
    component: () => import('./views/HomePage.vue'),
  },

  {
    path: '/apps',
    name: 'apps',
    component: () => import('./components/ModulePage.vue'),
    children: [
      {
        path: 'test',
        name: 'testModule',
        component: TestModule,
      },
      {
        path: 'remote1/:pathMatch(.*)*',
        name: 'remote1',
        component: () => import('./test'),
        props: true,
      },
    ],
  },
  {
    path: '/ap/remote1/:pathMatch(.*)*',
    name: 'apremote1',
    component: () => import('./test'),
    props: true,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
});

export default router;
