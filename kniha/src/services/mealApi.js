const BASE = "https://www.themealdb.com/api/json/v1/1";

export async function searchMeals(name = "") {
  try {
    const res = await fetch(`${BASE}/search.php?s=${name.trim()}`);
    const data = await res.json();
    return data.meals || [];
  } catch {
    return [];
  }
}

export async function getMealById(id) {
  try {
    const res = await fetch(`${BASE}/lookup.php?i=${id}`);
    const data = await res.json();
    return data.meals ? data.meals[0] : null;
  } catch {
    return null;
  }
}

export async function getRandomMeal() {
  try {
    const res = await fetch(`${BASE}/random.php`);
    const data = await res.json();
    return data.meals ? data.meals[0] : null;
  } catch {
    return null;
  }
}

export async function getCategories() {
  try {
    const res = await fetch(`${BASE}/list.php?c=list`);
    const data = await res.json();
    return data.meals ? data.meals.map((c) => c.strCategory) : [];
  } catch {
    return [];
  }
}

export async function getMealsByCategory(category) {
  try {
    const res = await fetch(`${BASE}/filter.php?c=${category}`);
    const data = await res.json();
    return data.meals || [];
  } catch {
    return [];
  }
}

export function getMealIngredients(meal) {
  const items = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      items.push({
        name: ing.trim(),
        measure: measure ? measure.trim() : "",
      });
    }
  }
  return items;
}
