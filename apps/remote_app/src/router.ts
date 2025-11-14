import { createRouter, createWebHistory } from "vue-router";
import HomePage from "./views/HomePage.vue";
import NestedPage from "./views/NestedPage.vue";
import ContractsPage from "./views/ContractsPage.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", name: "homePage", component: HomePage },
    { path: "/nested-page", name: "nestedPage", component: NestedPage },
    {
      path: "/:organizationId/:tenantId/:departmentId/contracts",
      props: true,
      name: "contracts",
      component: ContractsPage,
    },
  ],
});

export default router;
