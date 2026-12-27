<script>
// Ce fichier exporte un store Pinia : il ne dessine aucun élément HTML.
import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
// Mémoire commune : état, valeurs calculées et actions utilisées par les composants.
// main.js la crée avant les vues ; bestiaryStorage.js gère le format de sauvegarde.
import { validateCreature } from '../utils/creatureValidation.js'
import { loadBestiary, saveBestiary } from '../utils/bestiaryStorage.js'

import { initialCreatures } from '../utils/bestiary.js'

// Setup store : ref = état, computed = valeurs déduites, fonctions = actions.
export const useBestiaryStore = defineStore('bestiary', () => {
  // Restaurer avant d’afficher une vue, même en arrivant directement sur /invoquer.
  const saved = loadBestiary()
  // ? : choisit la sauvegarde si elle est valide, sinon les créatures de départ.
  // map crée un nouveau tableau ; ... copie chaque objet pour ne pas modifier le modèle initial.
  const creatures = ref(saved ? saved.creatures : initialCreatures.map((creature) => ({ ...creature })))
  // Les ids évitent de dupliquer les noms/statistiques des créatures favorites.
  const favoriteIds = ref(saved ? saved.favoriteIds : [])

  // Point de sauvegarde commun : aucun appel localStorage nécessaire dans les actions.
  watch(
    // La première fonction indique ce qu'on surveille ; la seconde réagit aux changements.
    () => ({ creatures: creatures.value, favoriteIds: favoriteIds.value }),
    (state) => saveBestiary(state),
    // deep suit aussi les ajouts dans les tableaux ; immediate initialise la sauvegarde.
    // flush post regroupe les mutations synchrones (bannissement + retrait du favori).
    { deep: true, immediate: true, flush: 'post' },
  )

  // Ces valeurs se recalculent depuis l’état : aucun compteur à synchroniser.
  // filter garde seulement les créatures dont l'id est présent dans favoriteIds.
  const favorites = computed(() =>
    creatures.value.filter((creature) => favoriteIds.value.includes(creature.id)),
  )
  const favoritesCount = computed(() => favorites.value.length)
  // reduce additionne les PV : sum est le total accumulé et 0 la valeur de départ.
  const totalHp = computed(() => favorites.value.reduce((sum, creature) => sum + creature.hp, 0))
  const totalAttack = computed(() =>
    favorites.value.reduce((sum, creature) => sum + creature.attack, 0),
  )
  // Éviter la division par zéro lorsque la liste des favoris est vide.
  const averageAttack = computed(() =>
    favoritesCount.value === 0 ? 0 : totalAttack.value / favoritesCount.value,
  )
  const totalDefense = computed(() =>
  favorites.value.reduce(
    (sumDefense, creature) => sumDefense + creature.defense,
    0,
  ),
)

const averageDefense = computed(() =>
  favoritesCount.value === 0
    ? 0
    : totalDefense.value / favoritesCount.value,
)

const strongFavoritesCount = computed(() =>
  favorites.value.filter((creature) => creature.attack >= 30).length,
)

  // Même action depuis une carte ou le panneau : ajouter ou retirer cet id de la sélection.
  function toggleFavorite(id) {
    // some répond à la question : existe-t-il au moins une créature avec cet id ?
    // Seule une créature encore présente peut devenir favorite.
    if (!creatures.value.some((creature) => creature.id === id)) return

    if (favoriteIds.value.includes(id)) {
      // Déjà favori : garder tous les autres ids revient à retirer celui-ci.
      favoriteIds.value = favoriteIds.value.filter((favoriteId) => favoriteId !== id)
    } else {
      // Pas encore favori : push ajoute son id à la fin du tableau.
      favoriteIds.value.push(id)
    }
  }

  // filter remplace les tableaux : conserver un accès réactif au store dans les composants.
  function remove(id) {
    // creation constante pour recevoir si ok ou annuler 
    const creatureToBan = creatures.value.find(
    (creature) => creature.id === id,
  )

  if (!creatureToBan) {
    return
  }

  const isBanned = confirm(
    `Voulez vous vraiment bannir ${creatureToBan.name} ?`,
  )

    // Bannir retire aussi la référence éventuelle dans les favoris.
    //si isBanned == True 
    if (isBanned) {
      creatures.value = creatures.value.filter((creature) => creature.id !== id);
    favoriteIds.value = favoriteIds.value.filter((favoriteId) => favoriteId !== id);
    }
    
  }

  // Renvoie le nouvel id, ou null si les règles communes ne sont pas satisfaites.
  function add(creature) {
    // La validation est répétée ici pour protéger aussi les ajouts faits hors du formulaire.
    if (Object.keys(validateCreature(creature)).length) return null

    // Un UUID ne dépend ni du nombre de cartes ni des monstres déjà bannis.
    let id = crypto.randomUUID()
    // Dans le cas très rare d'un id déjà présent, en générer un autre.
    while (creatures.value.some((existing) => existing.id === id)) id = crypto.randomUUID()
    // Copier les champs prévus pour rester indépendant du brouillon réactif du formulaire.
    creatures.value.push({
      id,
      // trim retire les espaces au début et à la fin du texte.
      name: creature.name.trim(),
      type: creature.type,
      hp: creature.hp,
      attack: creature.attack,
      defense: creature.defense,
      legend: creature.legend.trim(),
    })
    return id
  }

  // return rend ces données et actions accessibles via bestiary dans les composants.
  // Dans le store, les refs utilisent .value ; via bestiary, Pinia les lit automatiquement.
  return {
    creatures, favoriteIds,
    favorites, favoritesCount, totalHp, totalAttack, averageAttack,averageDefense,strongFavoritesCount,totalDefense,
    toggleFavorite, remove, add,
  }
})

</script>
