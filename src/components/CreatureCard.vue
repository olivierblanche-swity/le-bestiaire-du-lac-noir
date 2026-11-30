<script setup>
import { computed } from 'vue'
// Présente la créature reçue de CreaturesList et appelle directement les gestes Pinia.
import { useBestiaryStore } from '../stores/bestiary'

// La carte reçoit une créature pour l’afficher, sans modifier ses données.
const props = defineProps({
  creature: { type: Object, required: true },
})
const bestiary = useBestiaryStore()
// L’état visuel se déduit des identifiants favoris conservés dans le store.
const isFavorite = computed(() => bestiary.favoriteIds.includes(props.creature.id))
</script>

<template>
<article
    :class="creature.id % 2 ? '-rotate-1' : 'rotate-1'"
            class="paper border-[6px] border-double border-encre p-4 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:rotate-0"
          >
            <header class="flex items-start justify-between gap-2">
              <div>
                <p class="font-display text-sm tracking-widest text-encre/60">
                  N° {{ String(creature.id).padStart(2, '0') }}
                </p>
                <h3 class="font-display text-3xl leading-none text-sang">
                  {{ creature.name }}
                </h3>
              </div>
              <span
                class="rotate-6 border-2 border-sang px-2 py-0.5 font-display text-base uppercase tracking-widest text-sang"
                >{{ creature.type }}</span
              >
            </header>
            <p class="my-3 border-y border-encre/30 py-2 text-base italic">
              « {{ creature.legend }} »
            </p>
            <dl class="grid grid-cols-3 gap-2 text-center">
              <div class="border-2 border-encre p-1">
                <dt class="font-display text-sm tracking-widest">♥ PV</dt>
                <dd class="font-display text-3xl leading-none">{{ creature.hp }}</dd>
              </div>
              <div class="border-2 border-encre p-1">
                <dt class="font-display text-sm tracking-widest">♠ Attaque</dt>
                <dd class="font-display text-3xl leading-none">{{ creature.attack }}</dd>
              </div>
              <div class="border-2 border-encre p-1">
                <dt class="font-display text-sm tracking-widest">♦ Défense</dt>
                <dd class="font-display text-3xl leading-none">{{ creature.defense }}</dd>
              </div>
            </dl>
            <!-- Gestes par id : aucune prop modifiée ni événement envoyé au parent. -->
            <div class="mt-4 flex gap-2">
              <button
              type="button"
              class="flex-1 border-2 border-sang px-2 py-2 font-display text-lg tracking-widest"
              :class="isFavorite ? 'bg-sang text-papier' : 'text-sang hover:bg-sang hover:text-papier'"
              :aria-label="`${isFavorite ? 'Retirer' : 'Ajouter'} ${creature.name} ${isFavorite ? 'des' : 'aux'} favoris`"
              @click="bestiary.toggleFavorite(creature.id)"
            >
              {{ isFavorite ? '♥ En favori' : '♡ Ajouter aux favoris' }}
            </button>
              <button
                type="button"
                :aria-label="`Bannir ${creature.name}`"
                @click="bestiary.remove(creature.id)"
                class="border-2 border-encre/50 px-2 py-2 font-display text-lg tracking-widest text-encre/60 hover:border-sang hover:text-sang"
              >
                ✕ Bannir
              </button>
            </div>
          </article>
</template>
