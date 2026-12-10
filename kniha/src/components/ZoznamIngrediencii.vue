<script setup>
import { ref } from "vue";

defineProps({
  ingrediencie: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(["pridat-do-nakupu"]);
const pridaneIndexy = ref([]);

function klikNaPridanie(polozka, index) {
  emit("pridat-do-nakupu", polozka);
  pridaneIndexy.value.push(index);
}
</script>

<template>
  <div class="ingrediencie-box">
    <h3>Potrebné suroviny:</h3>
    <ul class="zoznam">
      <li v-for="(polozka, index) in ingrediencie" :key="index" class="riadok">
        <span>{{ polozka }}</span>
        <button
          @click="klikNaPridanie(polozka, index)"
          :disabled="pridaneIndexy.includes(index)"
          class="pridat-btn"
        >
          {{ pridaneIndexy.includes(index) ? "✓ Pridané" : "+ Do košíka" }}
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.ingrediencie-box {
  background: #fff8e1;
  padding: 20px;
  border-radius: 8px;
  margin: 20px 0;
}
.zoznam {
  list-style: none;
  margin-top: 10px;
}
.riadok {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #ffe082;
}
.pridat-btn {
  background: #2e7d32;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
}
.pridat-btn:disabled {
  background: #9e9e9e;
  cursor: default;
}
</style>
