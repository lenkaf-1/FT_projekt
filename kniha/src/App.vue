<script setup>
import { RouterView } from "vue-router";
import HlavickaWebu from "@/components/HlavickaWebu.vue";
import PataWebu from "@/components/PataWebu.vue";
</script>

<template>
  <div class="aplikacia">
    <HlavickaWebu />
    <main class="kontajner hlavny-obsah">
      <RouterView />
    </main>
    <PataWebu />
  </div>
</template>

<style scoped>
.aplikacia {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.hlavny-obsah {
  flex: 1;
  width: 100%;
}
</style>
