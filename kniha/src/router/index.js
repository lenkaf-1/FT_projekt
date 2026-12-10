import { createRouter, createWebHashHistory } from "vue-router";
import DomovView from "../views/DomovView.vue";
import DetailReceptuView from "../views/DetailReceptuView.vue";
import OblubeneView from "../views/OblubeneView.vue";
import NakupnyZoznamView from "../views/NakupnyZoznamView.vue";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: "/",
      name: "domov",
      component: DomovView,
    },
    {
      path: "/recept/:id",
      name: "detail-receptu",
      component: DetailReceptuView,
    },
    {
      path: "/oblubene",
      name: "oblubene",
      component: OblubeneView,
    },
    {
      path: "/nakup",
      name: "nakupny-zoznam",
      component: NakupnyZoznamView,
    },
  ],
});

export default router;
