<script setup>
import { RouterLink } from "vue-router";
import { useKucharkaStore } from "@/stores/kucharkaStore";

const props = defineProps({
  recept: {
    type: Object,
    required: true,
  },
});

const obchod = useKucharkaStore();
</script>

<template>
  <article class="karta">
    <img :src="recept.strMealThumb" :alt="recept.strMeal" class="obrazok" />
    <div class="obsah">
      <span v-if="recept.strCategory" class="stitek">{{
        recept.strCategory
      }}</span>
      <h3 class="nazov">{{ recept.strMeal }}</h3>

      <div class="akcie">
        <RouterLink :to="`/recept/${recept.idMeal}`" class="tlacidlo">
          Postup
        </RouterLink>

        <button
          @click="obchod.prepniOblubeny(recept)"
          class="srdce-btn"
          :title="
            obchod.jeOblubeny(recept.idMeal)
              ? 'Odobrať z obľúbených'
              : 'Pridať do obľúbených'
          "
        >
          {{ obchod.jeOblubeny(recept.idMeal) ? "❤️" : "🤍" }}
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.karta {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  transition: transform 0.2s;
}
.karta:hover {
  transform: translateY(-4px);
}
.obrazok {
  width: 100%;
  height: 180px;
  object-fit: cover;
}
.obsah {
  padding: 15px;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.stitek {
  font-size: 12px;
  background: #ffe0b2;
  color: #e65100;
  padding: 3px 8px;
  border-radius: 4px;
  align-self: flex-start;
  margin-bottom: 8px;
  font-weight: bold;
}
.nazov {
  font-size: 18px;
  margin-bottom: 15px;
}
.akcie {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.srdce-btn {
  background: none;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 8px 12px;
  font-size: 18px;
  cursor: pointer;
}
</style>
