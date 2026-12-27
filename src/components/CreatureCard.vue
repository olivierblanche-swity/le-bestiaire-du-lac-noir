<script setup>
// script setup contient le JavaScript utilisable directement dans le template ci-dessous.
import { computed } from 'vue'
import { useBestiaryStore } from './UseBestiary.vue'

// La prop identifie la créature ; le store gère les favoris et le bannissement.
const props = defineProps({
  // Object = un objet ; required = le parent doit fournir cette prop.
  creature: { type: Object, required: true },
})
// On retrouve le même store que dans les autres composants, pas une nouvelle liste.
const bestiary = useBestiaryStore()
// computed recalcule ce résultat quand les données lues changent.
// includes cherche l'id dans les favoris et renvoie true ou false.
const isFavorited = computed(() => bestiary.favoriteIds.includes(props.creature.id))

const emit = defineEmits(['idSend']);
const sendId = () => {
  emit("idSend", props.creature.id)
}
</script>

<template>
<!-- :class calcule une classe CSS. Le test ? valeurSiVrai : valeurSiFaux choisit l'inclinaison.
    % 2 donne le reste de la division par 2 pour les ids numériques.
    Un UUID n'est pas un nombre : ici le test choisit alors rotate-1. -->
<article
    :class="creature.id % 2 ? '-rotate-1' : 'rotate-1'"
            class="paper border-[6px] border-double border-encre p-4 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:rotate-0"
          >
            <header class="flex items-start justify-between gap-2">
              <div>
                <!-- String transforme l'id en texte ; padStart(2, '0') complète à gauche : 1 devient 01.
                    Un id déjà long, comme un UUID, reste entier. {{ ... }} affiche une expression. -->
                <p class="font-display text-sm tracking-widest text-encre/60">
                  N° {{ String(creature.id).padStart(2, '0') }}
                </p>
                <!-- emit pour envoyer l id de la creature afin de l afficher dans CreaturesList-->
                <h3 class="font-display text-3xl leading-none text-sang"><a href="#" @click.prevent ="sendId">{{ creature.name }}</a>
                  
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
            <!-- dl regroupe des valeurs : dt est le libellé et dd la valeur correspondante. -->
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

            <!-- @click appelle une action du store. Le texte et la couleur suivent isFavorited.
                :aria-label fournit un nom au bouton pour les lecteurs d'écran. -->
            <div class="mt-4 flex gap-2">
              <button
              type="button"
              class="flex-1 border-2 border-sang px-2 py-2 font-display text-lg tracking-widest"
              :class="isFavorited ? 'bg-sang text-papier' : 'text-sang hover:bg-sang hover:text-papier'"
              :aria-label="`${isFavorited ? 'Retirer' : 'Ajouter'} ${creature.name} ${isFavorited ? 'des' : 'aux'} favoris`"
              @click="bestiary.toggleFavorite(creature.id)"
            >
              {{ isFavorited ? '♥ En favori' : '♡ Ajouter aux favoris' }}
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
