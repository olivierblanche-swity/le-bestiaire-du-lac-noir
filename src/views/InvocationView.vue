<script setup>
import { onMounted } from 'vue'
import InvocationForm from '../components/InvocationForm.vue'

// Cette vue présente l'écran ; le formulaire s'occupe de la saisie et de l'ajout au store.
// onMounted change le titre de l'onglet quand la vue est montée.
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
