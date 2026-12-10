<script setup>
import { RouterLink } from "vue-router";
import { useKucharkaStore } from "@/stores/kucharkaStore";

const obchod = useKucharkaStore();
</script>

<template>
  <header class="hlavicka">
    <div class="kontajner navigacia">
      <RouterLink to="/" class="logo">Digitálna Kuchárka</RouterLink>
      <nav class="odkazy">
        <RouterLink to="/">Recepty</RouterLink>
        <RouterLink to="/oblubene">
          Obľúbené ({{ obchod.pocetOblubenych }})
        </RouterLink>
        <RouterLink to="/nakup">
          Nákupný zoznam ({{ obchod.pocetPoloziekNakupu }})
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.hlavicka {
  background-color: #2c3e50;
  color: white;
  padding: 15px 0;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}
.navigacia {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
}
.logo {
  font-size: 22px;
  font-weight: bold;
  color: white;
  text-decoration: none;
}
.odkazy {
  display: flex;
  gap: 20px;
}
.odkazy a {
  color: #ecf0f1;
  text-decoration: none;
  font-weight: 500;
}
.odkazy a.router-link-active {
  color: #ff9800;
  border-bottom: 2px solid #ff9800;
}
</style>
