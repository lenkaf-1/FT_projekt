import { defineStore } from "pinia";
import { ref, watch } from "vue";
import {
  searchMeals,
  getMealById,
  getRandomMeal,
  getCategories,
  getMealsByCategory,
  getMealIngredients,
} from "@/services/mealApi";
export const useCookbookStore = defineStore("cookbook", () => {
  const meals = ref([]);
  const categories = ref([]);
  const selectedMeal = ref(null);
  const loading = ref(false);

  const favorites = ref(JSON.parse(localStorage.getItem("favorites") || "[]"));
  const shoppingList = ref(
    JSON.parse(localStorage.getItem("shoppingList") || "[]"),
  );

  watch(
    favorites,
    (val) => {
      localStorage.setItem("favorites", JSON.stringify(val));
    },
    { deep: true },
  );

  watch(
    shoppingList,
    (val) => {
      localStorage.setItem("shoppingList", JSON.stringify(val));
    },
    { deep: true },
  );

  async function fetchMeals(query = "") {
    loading.value = true;
    meals.value = await searchMeals(query);
    loading.value = false;
  }

  async function fetchCategories() {
    categories.value = await getCategories();
  }

  async function fetchByCategory(category) {
    loading.value = true;
    meals.value = category
      ? await getMealsByCategory(category)
      : await searchMeals("");
    loading.value = false;
  }

  async function fetchRandom() {
    loading.value = true;
    const meal = await getRandomMeal();
    meals.value = meal ? [meal] : [];
    loading.value = false;
  }

  async function fetchDetail(id) {
    loading.value = true;
    selectedMeal.value = await getMealById(id);
    loading.value = false;
  }

  function toggleFavorite(meal) {
    const exists = favorites.value.some((item) => item.idMeal === meal.idMeal);
    if (exists) {
      favorites.value = favorites.value.filter(
        (item) => item.idMeal !== meal.idMeal,
      );
    } else {
      favorites.value.push(meal);
    }
  }

  function addIngredientsToShoppingList(meal) {
    const ingredients = getMealIngredients(meal);
    ingredients.forEach((ing) => {
      shoppingList.value.push({
        id: Date.now() + Math.random(),
        name: ing.name,
        measure: ing.measure,
        done: false,
      });
    });
  }

  return {
    meals,
    categories,
    selectedMeal,
    loading,
    favorites,
    shoppingList,
    fetchMeals,
    fetchCategories,
    fetchByCategory,
    fetchRandom,
    fetchDetail,
    toggleFavorite,
    addIngredientsToShoppingList,
  };
});
