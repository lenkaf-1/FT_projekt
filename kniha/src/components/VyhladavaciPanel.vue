<script setup>
import { ref } from "vue";

const hladanyText = ref("");
const vybranaKategoria = ref("");

const emit = defineEmits(["vyhladat", "zmenit-kategoriu"]);

const kategorie = [
  { nazov: "Všetko", hodnota: "" },
  { nazov: "Kuracie", hodnota: "Chicken" },
  { nazov: "Hovädzie", hodnota: "Beef" },
  { nazov: "Cestoviny", hodnota: "Pasta" },
  { nazov: "Dezerty", hodnota: "Dessert" },
  { nazov: "Vegetariánske", hodnota: "Vegetarian" },
];

function odoslatFormular() {
  vybranaKategoria.value = "";
  emit("vyhladat", hladanyText.value);
}

function vyberKategoriu(hodnota) {
  hladanyText.value = "";
  vybranaKategoria.value = hodnota;
  emit("zmenit-kategoriu", hodnota);
}
</script>

<template>
  <div class="vyhladavanie-box">
    <form @submit.prevent="odoslatFormular" class="formular">
      <label for="hladany-text" class="skryte">Hľadať jedlo</label>
      <input
        id="hladany-text"
        name="hladany-text"
        v-model="hladanyText"
        type="text"
        placeholder="Zadaj názov jedla (napr. Chicken, Pasta, Cake)..."
        class="vstup"
      />
      <button type="submit" class="tlacidlo">Hľadať</button>
    </form>

    <div class="kategorie">
      <button
        v-for="kat in kategorie"
        :key="kat.hodnota"
        type="button"
        @click="vyberKategoriu(kat.hodnota)"
        :class="['kat-tlacidlo', { aktivna: vybranaKategoria === kat.hodnota }]"
      >
        {{ kat.nazov }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.vyhladavanie-box {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin-bottom: 20px;
}
.formular {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}
.skryte {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}
.vstup {
  flex: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 16px;
}
.kategorie {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.kat-tlacidlo {
  background: #eceff1;
  border: none;
  padding: 6px 12px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
}
.kat-tlacidlo.aktivna {
  background: #e65100;
  color: white;
}
</style>
