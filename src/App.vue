<script setup>

import Header from './components/Header.vue'
import BestiaryView from './views/BestiaryView.vue'
import Footer from './components/Footer.vue'

</script>

<template>

<Header />
<main>
  <!-- À remplacer par RouterView lorsque Vue Router sera configuré. -->
  <BestiaryView />
</main>
<Footer />

</template>

<style scoped></style>
