<script setup>
import { onMounted } from 'vue';
import { RouterLink } from 'vue-router'

// Le routeur affiche cette vue quand aucune adresse définie ne correspond.
// onMounted met à jour le titre de l'onglet lorsque cette vue est montée.
onMounted(() => {
  document.title = 'Plouf dans le lac - Le Bestiaire du Lac Noir'
})
</script>

<template>
  <main >
    <h1>404 — Page introuvable</h1>
    <p class="pb-8">Cette partie du lac reste inexplorée…</p>

    <RouterLink :to="{ name: 'bestiary' }" class="nav-link  border-2 border-papier/70 px-4 py-1 hover:border-ocre hover:text-ocre focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocre">
      Retour au bestiaire
    </RouterLink>
  </main>
</template>
