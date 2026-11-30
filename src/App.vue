<script setup>

import Header from './components/Header.vue'
// Coquille commune : Header et Footer restent affichés quand RouterView change de vue.
import { RouterView } from 'vue-router'
import Footer from './components/Footer.vue'

</script>

<template>

<Header />
<main class="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
  <!-- La vue correspondant à l'adresse actuelle est affichée ici. -->
  <RouterView />
</main>
<Footer />

</template>

<style scoped></style>
