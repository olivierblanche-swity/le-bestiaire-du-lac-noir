<script setup>
import { useBestiaryStore } from './UseBestiary.vue'

// Lire les données via bestiary conserve leur mise à jour automatique à l'écran.
const bestiary = useBestiaryStore()
</script>

<template>
  <aside aria-labelledby="favorites-title" class="relative h-fit border-y-4 border-abysse bg-abysse/80 px-9 py-5 lg:sticky lg:top-6">
    <div class="film absolute inset-y-0 left-0 w-6" aria-hidden="true"></div>
    <div class="film absolute inset-y-0 right-0 w-6" aria-hidden="true"></div>
    <p class="font-display text-sm tracking-[0.4em] text-algue">SÉANCE DE MINUIT</p>
    <h2 id="favorites-title" class="font-title text-3xl text-ocre">Mes favoris</h2>
    <hr class="my-4 border-papier/20" />

    <!-- v-if affiche la liste seulement si elle contient des favoris.
        v-for répète une ligne par favori ; le bouton appelle la même action que la carte. -->
    <ul v-if="bestiary.favorites.length > 0" class="space-y-3">
      <li v-for="creature in bestiary.favorites"
      :key="creature.id"
      class="flex items-center justify-between gap-2">
        <div>
          <p class="font-display text-xl leading-5 text-ocre">{{ creature.name }}</p>
          <p class="text-base text-papier/70">♥ {{ creature.hp }} · ♠ {{ creature.attack }}</p>
        </div>
        <button
          type="button"
          :aria-label="`Retirer ${creature.name} des favoris`"
          class="border border-papier/40 px-2 text-papier/70 hover:border-sang hover:text-sang"
          @click="bestiary.toggleFavorite(creature.id)"
        >✕</button>
      </li>
    </ul>
    <!-- v-else affiche ce message lorsque la condition du v-if est fausse. -->
    <p v-else class="text-papier/70">
      Aucun favori pour l'instant. Qui oses-tu inviter à la séance ?
    </p>

    <!-- Les totaux restent calculés dans le store ; ici, on ne fait que les présenter. -->
    <dl class="mt-6 space-y-2 border-t-2 border-papier/20 pt-4">
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>FAVORIS</dt>
        <dd class="text-ocre">{{ bestiary.favorites.length }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>PV TOTAUX</dt>
        <dd class="text-ocre">{{ bestiary.totalHp }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>ATTAQUE TOTALE</dt>
        <dd class="text-ocre">{{ bestiary.totalAttack }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>ATTAQUE MOYENNE</dt>
        <!-- toFixed(1) produit un texte avec une décimale, sans changer le nombre dans le store. -->
        <dd class="text-ocre">{{ bestiary.averageAttack.toFixed(1) }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>FAVORIS PUISSANTS A >= 30</dt>
        <dd class="text-ocre">{{ bestiary.strongFavoritesCount }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>DEFENSE TOTALE</dt>
        <dd class="text-ocre">{{ bestiary.totalDefense }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>DEFENSE MOYENNE</dt>
        <dd class="text-ocre">{{ bestiary.averageDefense.toFixed(1) }}</dd>
      </div>
    </dl>
  </aside>
</template>
