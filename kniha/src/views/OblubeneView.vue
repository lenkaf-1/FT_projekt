<script setup>
import { useKucharkaStore } from "@/stores/kucharkaStore";
import KartaReceptu from "@/components/KartaReceptu.vue";
import { RouterLink } from "vue-router";

const store = useKucharkaStore();
</script>

<template>
  <div>
    <h1 class="nadpis-sekcie">Moje obľúbené recepty</h1>

    <div v-if="store.oblubeneRecepty.length === 0" class="prazdne">
      <p>Zatiaľ nemáš uložené žiadne obľúbené recepty.</p>
      <RouterLink to="/" class="tlacidlo" style="margin-top: 15px">
        Prejsť na výber receptov
      </RouterLink>
    </div>

    <div v-else class="mriezka-receptov">
      <KartaReceptu
        v-for="recept in store.oblubeneRecepty"
        :key="recept.idMeal"
        :recept="recept"
      />
    </div>
  </div>
</template>

<style scoped>
.prazdne {
  background: white;
  padding: 30px;
  border-radius: 8px;
  text-align: center;
}
</style>
