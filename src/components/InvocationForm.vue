<script setup>
import { nextTick, reactive, ref } from 'vue'
// Saisie locale -> règles communes -> action add du store -> route nommée bestiary.
import { RouterLink, useRouter } from 'vue-router'
import { useBestiaryStore } from '../stores/bestiary'
import { creatureTypes, validateCreature } from '../utils/creatureValidation'

const router = useRouter()
const bestiary = useBestiaryStore()
const formElement = ref(null)
// Bloquer les doubles envois pendant le changement de route.
const submitting = ref(false)
// Les nombres commencent vides : zéro reste une vraie saisie pour attaque/défense.
const creature = reactive({ name: '', type: 'Lac', hp: '', attack: '', defense: '', legend: '' })
// Objet { champ: message } ; aucune erreur au chargement du formulaire.
const errors = ref({})

// Pendant la saisie, on retire seulement une erreur déjà affichée et corrigée.
function clearResolvedError(field) {
  if (errors.value[field] && !validateCreature(creature)[field]) delete errors.value[field]
}

async function submit() {
  if (submitting.value) return
  errors.value = validateCreature(creature)
  if (Object.keys(errors.value).length) {
    // Attendre le rendu des attributs aria-invalid avant de chercher le premier champ.
    await nextTick()
    formElement.value.querySelector('[aria-invalid="true"]')?.focus()
    return
  }
  submitting.value = true
  try {
    // Le store vérifie aussi les données et génère l’id ; null signifie ajout refusé.
    if (bestiary.add(creature) !== null) await router.push({ name: 'bestiary' })
  } finally {
    // Libérer le bouton même si la navigation échoue.
    submitting.value = false
  }
}
</script>

<template>
  <!-- novalidate évite les bulles natives ; submit.prevent évite le rechargement.
       validateCreature applique les règles communes ; aria-describedby relie les erreurs aux champs. -->
<form ref="formElement" novalidate @submit.prevent="submit"
          class="paper relative space-y-6 border-[6px] border-double border-encre p-7 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]"
        >
          <span
            class="absolute -top-5 right-4 rotate-6 border-4 border-sang bg-papier px-3 py-1 font-display text-xl tracking-widest text-sang"
            >DOSSIER CONFIDENTIEL</span
          >

          <div>
            <label for="nom" class="block font-display text-xl tracking-widest"
              >Nom (obligatoire, 2 à 30 caractères)</label
            >
            <input
              id="nom"
              v-model="creature.name"
              name="name" required minlength="2" maxlength="30"
              :aria-invalid="Boolean(errors.name)"
              :aria-describedby="errors.name ? 'name-error' : undefined"
              @input="clearResolvedError('name')"
              type="text"
              placeholder="Ex. : L'Ombre du ponton"
              class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
            />
            <p v-if="errors.name" id="name-error" class="mt-1 text-base text-sang">{{ errors.name }}</p>
          </div>

          <div>
            <label for="type" class="block font-display text-xl tracking-widest"
              >Type (obligatoire)</label
            >
            <select
              id="type"
              v-model="creature.type" name="type" required
              :aria-invalid="Boolean(errors.type)"
              :aria-describedby="errors.type ? 'type-error' : undefined"
              @change="clearResolvedError('type')"
              class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
            >
              <option v-for="type in creatureTypes" :key="type" :value="type">{{ type }}</option>
            </select>
            <p v-if="errors.type" id="type-error" class="mt-1 text-base text-sang">{{ errors.type }}</p>
          </div>

          <!-- .number convertit la saisie ; un champ vidé reste '' et doit être refusé. -->
          <div class="grid grid-cols-3 gap-4">
            <div>
              <label for="pv" class="block font-display text-xl tracking-widest"
                >♥ PV (1–200)</label
              >
              <input
                id="pv"
                v-model.number="creature.hp" name="hp" required min="1" max="200" step="any"
                :aria-invalid="Boolean(errors.hp)"
                :aria-describedby="errors.hp ? 'hp-error' : undefined"
                @input="clearResolvedError('hp')"
                type="number"
                class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
              />
              <p v-if="errors.hp" id="hp-error" class="mt-1 text-base text-sang">{{ errors.hp }}</p>
            </div>
            <div>
              <label for="atk" class="block font-display text-xl tracking-widest"
                >♠ Attaque (0–50)</label
              >
              <input
                id="atk"
                v-model.number="creature.attack" name="attack" required min="0" max="50" step="any"
                :aria-invalid="Boolean(errors.attack)"
                :aria-describedby="errors.attack ? 'attack-error' : undefined"
                @input="clearResolvedError('attack')"
                type="number"
                class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
              />
              <p v-if="errors.attack" id="attack-error" class="mt-1 text-base text-sang">{{ errors.attack }}</p>
            </div>
            <div>
              <label for="def" class="block font-display text-xl tracking-widest"
                >♦ Défense (0–50)</label
              >
              <input
                id="def"
                v-model.number="creature.defense" name="defense" required min="0" max="50" step="any"
                :aria-invalid="Boolean(errors.defense)"
                :aria-describedby="errors.defense ? 'defense-error' : undefined"
                @input="clearResolvedError('defense')"
                type="number"
                class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
              />
              <p v-if="errors.defense" id="defense-error" class="mt-1 text-base text-sang">{{ errors.defense }}</p>
            </div>
          </div>

          <div>
            <label
              for="legende"
              class="block font-display text-xl tracking-widest"
              >Légende (facultatif, 80 caractères maximum)</label
            >
            <textarea
              id="legende"
              v-model="creature.legend" name="legend" maxlength="80"
              :aria-invalid="Boolean(errors.legend)"
              :aria-describedby="errors.legend ? 'legend-error' : undefined"
              @input="clearResolvedError('legend')"
              rows="3"
              placeholder="Une phrase qui fait frissonner…"
              class="w-full border-2 border-encre/40 bg-transparent px-2 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
            ></textarea>
            <p v-if="errors.legend" id="legend-error" class="mt-1 text-base text-sang">{{ errors.legend }}</p>
          </div>

          <div class="flex flex-wrap items-center gap-5">
            <button
              type="submit"
              :disabled="submitting"
              class="border-2 border-sang bg-sang px-5 py-2 font-display text-2xl tracking-widest text-papier hover:brightness-110"
            >
              ☠ Invoquer
            </button>
            <RouterLink :to="{ name: 'bestiary' }" class="text-encre/70 hover:text-sang"
              >← Retour au bestiaire</RouterLink
            >
          </div>
        </form>
</template>
