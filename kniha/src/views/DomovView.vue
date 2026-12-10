<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import VyhladavaciPanel from "@/components/VyhladavaciPanel.vue";
import KartaReceptu from "@/components/KartaReceptu.vue";

const router = useRouter();
const recepty = ref([]);
const nacitavaSa = ref(false);
const chybovaHlaska = ref("");

const API_URL = "https://www.themealdb.com/api/json/v1/1";

async function nacitajReceptyPodlaNazvu(hladanyVyraz = "") {
  nacitavaSa.value = true;
  chybovaHlaska.value = "";
  try {
    const odpoved = await fetch(`${API_URL}/search.php?s=${hladanyVyraz}`);
    const data = await odpoved.json();
    recepty.value = data.meals || [];
  } catch (chyba) {
    chybovaHlaska.value = "Nepodarilo sa načítať recepty zo servera.";
  } finally {
    nacitavaSa.value = false;
  }
}

async function nacitajPodlaKategorie(kategoria) {
  if (!kategoria) {
    nacitajReceptyPodlaNazvu("");
    return;
  }
  nacitavaSa.value = true;
  try {
    const odpoved = await fetch(`${API_URL}/filter.php?c=${kategoria}`);
    const data = await odpoved.json();
    recepty.value = data.meals || [];
  } catch (chyba) {
    chybovaHlaska.value = "Chyba pri filtrovaní kategórie.";
  } finally {
    nacitavaSa.value = false;
  }
}

async function otvorNahodnyRecept() {
  const odpoved = await fetch(`${API_URL}/random.php`);
  const data = await odpoved.json();
  if (data.meals && data.meals[0]) {
    router.push(`/recept/${data.meals[0].idMeal}`);
  }
}

onMounted(() => {
  nacitajReceptyPodlaNazvu("");
});
</script>

<template>
  <div>
    <div class="horny-panel">
      <h1 class="nadpis-sekcie">Objav nové recepty</h1>
      <button @click="otvorNahodnyRecept" class="tlacidlo tlacidlo-sekundarne">
        Náhodný recept
      </button>
    </div>

    <VyhladavaciPanel
      @vyhladat="nacitajReceptyPodlaNazvu"
      @zmenit-kategoriu="nacitajPodlaKategorie"
    />

    <p v-if="nacitavaSa">Načítavam recepty...</p>
    <p v-else-if="chybovaHlaska">{{ chybovaHlaska }}</p>
    <p v-else-if="recepty.length === 0">
      Nenašli sa žiadne recepty. Skús iný názov.
    </p>

    <div v-else class="mriezka-receptov">
      <KartaReceptu
        v-for="polozka in recepty"
        :key="polozka.idMeal"
        :recept="polozka"
      />
    </div>
  </div>
</template>

<style scoped>
.horny-panel {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
