<script setup>
defineProps({
  polozka: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["prepnut", "zmazat"]);
</script>

<template>
  <li class="polozka">
    <label class="oznacenie">
      <input
        type="checkbox"
        :checked="polozka.kupene"
        @change="emit('prepnut', polozka.id)"
      />
      <span :class="{ preskrtnute: polozka.kupene }">{{ polozka.nazov }}</span>
    </label>
    <button @click="emit('zmazat', polozka.id)" class="zmazat-btn">✕</button>
  </li>
</template>

<style scoped>
.polozka {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  padding: 12px 15px;
  margin-bottom: 8px;
  border-radius: 6px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}
.oznacenie {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  font-size: 16px;
}
.preskrtnute {
  text-decoration: line-through;
  color: #888;
}
.zmazat-btn {
  background: #e53935;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 4px 9px;
  cursor: pointer;
}
</style>
