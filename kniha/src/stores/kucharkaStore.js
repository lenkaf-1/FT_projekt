import { ref, computed, watch } from "vue";
import { defineStore } from "pinia";

export const useKucharkaStore = defineStore("kucharka", () => {
  const ulozeneOblubene =
    JSON.parse(localStorage.getItem("moje_oblubene")) || [];
  const ulozenyNakup = JSON.parse(localStorage.getItem("moj_nakup")) || [];

  const oblubeneRecepty = ref(ulozeneOblubene);
  const nakupnyZoznam = ref(ulozenyNakup);

  const pocetOblubenych = computed(() => oblubeneRecepty.value.length);
  const pocetPoloziekNakupu = computed(() => nakupnyZoznam.value.length);

  function prepniOblubeny(recept) {
    const index = oblubeneRecepty.value.findIndex(
      (item) => item.idMeal === recept.idMeal,
    );
    if (index === -1) {
      oblubeneRecepty.value.push(recept);
    } else {
      oblubeneRecepty.value.splice(index, 1);
    }
  }

  function jeOblubeny(idReceptu) {
    return oblubeneRecepty.value.some((item) => item.idMeal === idReceptu);
  }

  function pridajDoNakupu(nazovIngrediencie) {
    if (!nazovIngrediencie.trim()) return;
    nakupnyZoznam.value.push({
      id: Date.now() + Math.random(),
      nazov: nazovIngrediencie,
      kupene: false,
    });
  }

  function odstranZNakupu(idPolozky) {
    nakupnyZoznam.value = nakupnyZoznam.value.filter(
      (polozka) => polozka.id !== idPolozky,
    );
  }

  function prepniStavPolozky(idPolozky) {
    const polozka = nakupnyZoznam.value.find((p) => p.id === idPolozky);
    if (polozka) {
      polozka.kupene = !polozka.kupene;
    }
  }

  watch(
    oblubeneRecepty,
    (novaHodnota) => {
      localStorage.setItem("moje_oblubene", JSON.stringify(novaHodnota));
    },
    { deep: true },
  );

  watch(
    nakupnyZoznam,
    (novaHodnota) => {
      localStorage.setItem("moj_nakup", JSON.stringify(novaHodnota));
    },
    { deep: true },
  );

  return {
    oblubeneRecepty,
    nakupnyZoznam,
    pocetOblubenych,
    pocetPoloziekNakupu,
    prepniOblubeny,
    jeOblubeny,
    pridajDoNakupu,
    odstranZNakupu,
    prepniStavPolozky,
  };
});
