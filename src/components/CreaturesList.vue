<script setup>
import CreatureCard from './CreatureCard.vue'
import { initialCreatures } from '../stores/bestiary'

// Tableau fixe déjà préparé : aucun store Pinia ni sauvegarde n’est actif.
// La lecture du store réactif remplacera cette source à l’étape 8.
const creatures = initialCreatures
</script>

<template>
  <div class="lg:col-span-2">
    <div class="mb-8 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
      <p class="font-display text-xl tracking-widest text-algue">
        6 créatures à l'affiche
      </p>
    </div>
    <!-- Un seul modèle de carte, répété pour chaque créature fixe. -->
    <div class="grid gap-8 sm:grid-cols-2">
      <CreatureCard v-for="creature in creatures" :key="creature.id" :creature="creature" />
    </div>
  </div>
</template>
