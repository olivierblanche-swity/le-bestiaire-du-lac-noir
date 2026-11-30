<script setup>

import Header from './components/Header.vue'
import BestiaryView from './views/BestiaryView.vue'
import Footer from './components/Footer.vue'

</script>

<template>

<Header />
<main class="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
  <!-- À remplacer par RouterView lorsque Vue Router sera configuré. -->
  <BestiaryView />
</main>
<Footer />

</template>

<style scoped></style>
