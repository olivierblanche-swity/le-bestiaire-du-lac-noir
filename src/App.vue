<script setup>

import HeaderComponents from './components/Header.vue'
// Coquille commune : Header et Footer restent affichés quand RouterView change de vue.
import { RouterView } from 'vue-router'
import FooterComponents from './components/Footer.vue'

</script>

<template>

<!-- Les noms avec tirets correspondent aux composants importés en PascalCase ci-dessus. -->
<header-components />
<main class="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
  <!-- La vue correspondant à l'adresse actuelle est affichée ici. -->
  <RouterView />
</main>
<footer-components />

</template>

<style scoped></style>
