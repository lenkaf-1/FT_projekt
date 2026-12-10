<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute, RouterLink } from "vue-router";
import { useKucharkaStore } from "@/stores/kucharkaStore";
import ZoznamIngrediencii from "@/components/ZoznamIngrediencii.vue";

const route = useRoute();
const obchod = useKucharkaStore();

const recept = ref(null);
const nacitavaSa = ref(true);

const zoznamSurovin = computed(() => {
  if (!recept.value) return [];
  const vysledok = [];
  for (let i = 1; i <= 20; i++) {
    const surovina = recept.value[`strIngredient${i}`];
    const mnozstvo = recept.value[`strMeasure${i}`];
    if (surovina && surovina.trim() !== "") {
      vysledok.push(
        `${mnozstvo ? mnozstvo.trim() : ""} ${surovina.trim()}`.trim(),
      );
    }
  }
  return vysledok;
});

onMounted(async () => {
  const id = route.params.id;
  const odpoved = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
  );
  const data = await odpoved.json();
  recept.value = data.meals ? data.meals[0] : null;
  nacitavaSa.value = false;
});
</script>

<template>
  <div>
    <RouterLink
      to="/"
      class="tlacidlo tlacidlo-sekundarne"
      style="margin-bottom: 20px"
    >
      ← Späť na recepty
    </RouterLink>

    <p v-if="nacitavaSa">Načítavam detail receptu...</p>

    <div v-else-if="recept" class="detail-karta">
      <div class="hlavicka-detailu">
        <img
          :src="recept.strMealThumb"
          :alt="recept.strMeal"
          class="detail-obrazok"
        />
        <div>
          <h1>{{ recept.strMeal }}</h1>
          <p class="info">
            Kategória: <strong>{{ recept.strCategory }}</strong> | Kuchyňa:
            <strong>{{ recept.strArea }}</strong>
          </p>
          <button @click="obchod.prepniOblubeny(recept)" class="tlacidlo">
            {{
              obchod.jeOblubeny(recept.idMeal)
                ? "Odobrať z obľúbených"
                : "Pridať do obľúbených"
            }}
          </button>
        </div>
      </div>

      <ZoznamIngrediencii
        :ingrediencie="zoznamSurovin"
        @pridat-do-nakupu="obchod.pridajDoNakupu"
      />

      <h3>Postup prípravy:</h3>
      <p class="postup-text">{{ recept.strInstructions }}</p>
    </div>
  </div>
</template>

<style scoped>
.detail-karta {
  background: white;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
}
.hlavicka-detailu {
  display: flex;
  gap: 25px;
  align-items: center;
  flex-wrap: wrap;
}
.detail-obrazok {
  width: 280px;
  border-radius: 8px;
}
.info {
  margin: 10px 0 20px 0;
  color: #555;
}
.postup-text {
  white-space: pre-line;
  margin-top: 10px;
  color: #333;
}
</style>
