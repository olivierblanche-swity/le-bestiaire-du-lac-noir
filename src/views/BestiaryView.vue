<script setup>
import { onMounted } from 'vue';
import CreaturesList from '../components/CreaturesList.vue'
// Route bestiary : assembler les deux zones, sans gérer les données ou les actions.
import FavoritesAside from '../components/FavoritesAside.vue'


onMounted(() => {
  document.title = 'Le Bestiaire - Le Bestiaire du Lac Noir'
})
</script>

<template>
  <!-- La vue assemble les deux zones ; chaque composant gère son affichage. -->
  <section id="bestiaire" class="grid gap-10 lg:grid-cols-3">
    <CreaturesList />
    <FavoritesAside />
  </section>
</template>
