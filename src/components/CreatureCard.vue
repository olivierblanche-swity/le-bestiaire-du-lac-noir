<script setup>
defineProps({
  creature: { type: Object, required: true },
})
</script>

<template>
  <article>
    <h3>{{ creature.name }}</h3>
    <p>{{ creature.type }}</p>
    <p>{{ creature.legend }}</p>
    <dl>
      <dt>PV</dt>
      <dd>{{ creature.hp }}</dd>
      <dt>Attaque</dt>
      <dd>{{ creature.attack }}</dd>
      <dt>Défense</dt>
      <dd>{{ creature.defense }}</dd>
    </dl>
    <!-- Ajouter les boutons favoris et bannir avec les actions du store. -->
  </article>
</template>
