<script setup>
import { RouterLink } from 'vue-router'
// Navigation commune aux deux écrans ; noms de routes définis dans router/index.js.

import { useBestiaryStore } from './UseBestiary.vue'


const bestiary = useBestiaryStore()
</script>

<template>
  <header class="border-b-4 border-double border-papier/50 bg-abysse/70">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5">
      <div>
      <p class="font-display text-sm tracking-[0.4em] text-algue">UNE SÉANCE DE MINUIT</p>
      <p class="poster-title font-title text-4xl text-ocre sm:text-5xl">Le Bestiaire du Lac Noir</p>
      <p class="font-display text-sm tracking-[0.4em] text-algue">Nombre de favoris : {{ bestiary.favoritesCount }}</p>
      </div>
      <!-- RouterLink change la vue sans recharger le document ni perdre le store. -->
      <nav aria-label="Navigation principale" class="flex flex-wrap gap-3 font-display text-xl tracking-widest">
        <RouterLink :to="{ name: 'bestiary' }" class="nav-link border-2 border-papier/70 px-4 py-1 hover:border-ocre hover:text-ocre focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocre">Bestiaire</RouterLink>
        <RouterLink :to="{ name: 'invocation' }" class="nav-link border-2 border-papier/70 px-4 py-1 hover:border-ocre hover:text-ocre focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocre">Invoquer</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
/* scoped limite ces règles à ce composant. var lit une couleur définie dans main.css. */
/* RouterLink indique automatiquement la route courante avec aria-current. */
.nav-link[aria-current='page'] {
  border-color: var(--color-ocre);
  background-color: var(--color-ocre);
  color: var(--color-encre);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
</style>
