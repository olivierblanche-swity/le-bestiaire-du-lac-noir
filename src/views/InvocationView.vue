<script setup>
import { onMounted } from 'vue';
import InvocationForm from '../components/InvocationForm.vue'
// Route invocation : le composant InvocationForm porte la saisie, la validation et l’envoi.

onMounted(() => {
  document.title = 'Invocation - Le Bestiaire du Lac Noir'
})
</script>

<template>
  <section id="invocation" class="mx-auto max-w-xl">
    <h1 class="poster-title mb-8 font-title text-4xl text-ocre">Invoquer une créature</h1>
    <InvocationForm />
  </section>
</template>
