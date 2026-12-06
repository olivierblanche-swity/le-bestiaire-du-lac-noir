<script setup>
import CreatureCard from './CreatureCard.vue'
// Lire la collection partagée et confier l’affichage d’une créature à CreatureCard.
import { useBestiaryStore } from './UseBestiary.vue'

// Lire via le store conserve le lien réactif, même si la liste est remplacée.
const bestiary = useBestiaryStore()
</script>

<template>
  <div class="lg:col-span-2">
    <div class="mb-8 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
      <p class="font-display text-xl tracking-widest text-algue">
        {{ bestiary.creatures.length }} créatures à l'affiche
      </p>
    </div>
    <!-- Une seule prop par carte ; la clé id permet à Vue de suivre les suppressions. -->
    <div class="grid gap-8 sm:grid-cols-2">
      <CreatureCard 
      v-for="creature in bestiary.creatures" 
      :key="creature.id" 
      :creature="creature"
      :is-favorited="bestiary.favoriteIds.includes(creature.id)" 
      @toggle-favorite="bestiary.toggleFavorite($event)"
      @banish="bestiary.remove($event)"  
      />
    </div>
  </div>
</template>
