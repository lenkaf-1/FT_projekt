<script setup>
import { ref } from "vue";
import { useKucharkaStore } from "@/stores/kucharkaStore";
import PolozkaNakupu from "@/components/PolozkaNakupu.vue";

const store = useKucharkaStore();
const novaPolozka = ref("");

function pridatPolozku() {
  if (novaPolozka.value.trim()) {
    store.pridajDoNakupu(novaPolozka.value);
    novaPolozka.value = "";
  }
}
</script>

<template>
  <div>
    <h1 class="nadpis-sekcie">Nákupný zoznam</h1>

    <form @submit.prevent="pridatPolozku" class="pridat-formular">
      <input
        v-model="novaPolozka"
        type="text"
        placeholder="Pridať vlastnú surovinu (napr. 1kg múky)..."
        class="vstup"
      />
      <button type="submit" class="tlacidlo">Pridať</button>
    </form>

    <p v-if="store.nakupnyZoznam.length === 0">
      Tvoj nákupný zoznam je prázdny.
    </p>

    <ul v-else class="zoznam">
      <PolozkaNakupu
        v-for="polozka in store.nakupnyZoznam"
        :key="polozka.id"
        :polozka="polozka"
        @prepnut="store.prepniStavPolozky"
        @zmazat="store.odstranZNakupu"
      />
    </ul>
  </div>
</template>

<style scoped>
.pridat-formular {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}
.vstup {
  flex: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
.zoznam {
  list-style: none;
}
</style>
