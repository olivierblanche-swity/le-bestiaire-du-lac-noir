<script setup>
import CreatureCard from './CreatureCard.vue'

// À remplacer par les créatures du store Pinia.
const creatures = []
</script>

<template>
  <section aria-labelledby="creatures-title">
    <h2 id="creatures-title">Les créatures</h2>
    <ul v-if="creatures.length">
      <li v-for="creature in creatures" :key="creature.id">
        <CreatureCard :creature="creature" />
      </li>
    </ul>
    <p v-else>Aucune créature dans le registre pour le moment.</p>
  </section>
</template>
