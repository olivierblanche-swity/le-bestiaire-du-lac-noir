<script setup>
import { STORAGE_KEY } from '../utils/bestiaryStorage.js'

function resetBestiary() {
  const confirmed = confirm(
    'Réinitialiser le bestiaire ? Tes créatures ajoutées et tes favoris seront perdus.'
  )

  if (!confirmed) return

  localStorage.removeItem(STORAGE_KEY)
  window.location.reload()
}
</script>
<template>
  <!-- Ce composant n'a pas de script : il affiche uniquement du contenu fixe. -->
  <!-- Pied de page statique inclus une seule fois dans App.vue pour les deux routes. -->
    <footer class="mt-20 border-t-4 border-double border-papier/50 bg-abysse/70 py-8 text-center">
      <p class="font-title text-3xl text-ocre">— Fin ? —</p>
      <p class="mt-2 font-display text-lg tracking-widest text-papier/60">
        EAFC Charlemagne · Défi Framework côté client
      </p>
      <button type="button" class="nav-link  border-2 border-papier/70 px-4 py-1 hover:border-ocre hover:text-ocre focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocre" @click="resetBestiary">
        Réinitialiser le bestiaire
      </button>
    </footer>
</template>
