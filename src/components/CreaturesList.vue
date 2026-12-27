<script setup>
import { ref } from 'vue'
import CreatureCard from './CreatureCard.vue'
// Lire la collection partagée et confier l’affichage d’une créature à CreatureCard.
import { useBestiaryStore } from './UseBestiary.vue'

// Lire via le store conserve le lien réactif, même si la liste est remplacée.
const bestiary = useBestiaryStore()
// const qui va recevoir le emit de CreatureCard via @id-send="selectedId = $event"
const selectedId = ref(null)
</script>

<template>
  <div class="lg:col-span-2">
    <div class="mb-8 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
      <p class="font-display text-xl tracking-widest text-algue">
        {{ bestiary.creatures.length }} créatures à l'affiche | créature actuellement sélectionnée: id {{ selectedId }}
      </p>
    </div>
    <!-- v-for crée une carte pour chaque créature du store.
        :key donne à Vue un identifiant stable pour suivre chaque carte après une suppression.
        :creature transmet l'objet à la prop de CreatureCard ; les actions restent dans Pinia. -->
    <div class="grid gap-8 sm:grid-cols-2">
      <CreatureCard
      v-for="creature in bestiary.creatures"
      :key="creature.id"
      :creature="creature"
      @id-send="selectedId = $event"
      />
    </div>
  </div>
</template>
