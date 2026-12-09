import { createRouter, createWebHashHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import CategoriesView from "@/views/CategoriesView.vue";
import RandomMealView from "@/views/RandomMealView.vue";
import RecipeDetailView from "@/views/RecipeDetailView.vue";
import FavoritesView from "@/views/FavoritesView.vue";
import ShoppingListView from "@/views/ShoppingListView.vue";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: "/", name: "home", component: HomeView },
    { path: "/categories", name: "categories", component: CategoriesView },
    { path: "/random", name: "random", component: RandomMealView },
    { path: "/recipe/:id", name: "recipe-detail", component: RecipeDetailView },
    { path: "/favorites", name: "favorites", component: FavoritesView },
    {
      path: "/shopping-list",
      name: "shopping-list",
      component: ShoppingListView,
    },
  ],
});

export default router;
