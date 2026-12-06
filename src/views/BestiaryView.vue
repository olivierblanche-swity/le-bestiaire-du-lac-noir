<script setup>
import { onMounted } from 'vue';
import CreaturesList from '../components/CreaturesList.vue'
// Route bestiary : assembler les deux zones, sans gérer les données ou les actions.
import FavoritesAside from '../components/FavoritesAside.vue'
import { useBestiaryStore } from '../components/UseBestiary.vue'

const bestiary = useBestiaryStore()

onMounted(() => {
  document.title = 'Le Bestiaire - Le Bestiaire du Lac Noir'
})
</script>

<template>
  <!-- La vue assemble les deux zones ; chaque composant gère son affichage. -->
  <section id="bestiaire" class="grid gap-10 lg:grid-cols-3">
    <CreaturesList />
    <FavoritesAside 
    :favorites="bestiary.favorites"
    :total-hp="bestiary.totalHp"
    :total-attack="bestiary.totalAttack"
    :average-attack="bestiary.averageAttack"
    @remove-favorite="bestiary.toggleFavorite($event)"
    />
  </section>
</template>
