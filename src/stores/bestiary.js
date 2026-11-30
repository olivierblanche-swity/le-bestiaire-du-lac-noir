import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
// Mémoire commune : état, valeurs calculées et actions utilisées par les composants.
// main.js la crée avant les vues ; bestiaryStorage.js gère le format de sauvegarde.
import { validateCreature } from '../utils/creatureValidation.js'
import { loadBestiary, saveBestiary } from '../utils/bestiaryStorage.js'

// Données de départ : à utiliser uniquement en l'absence de sauvegarde.
// Une restauration localStorage ne doit pas réintroduire les monstres bannis.
export const initialCreatures = [
  {
    id: 1,
    name: 'La Chose des roseaux',
    type: 'Marais',
    hp: 40,
    attack: 12,
    defense: 6,
    legend: "Ça bruisse dans les roseaux. Et ce n'est pas le vent.",
  },
  {
    id: 2,
    name: 'Le Veilleur du phare',
    type: 'Spectre',
    hp: 55,
    attack: 18,
    defense: 4,
    legend: "Son faisceau balaie le lac. Il cherche quelqu'un.",
  },
  {
    id: 3,
    name: "L'Écailleux du lac noir",
    type: 'Lac',
    hp: 80,
    attack: 25,
    defense: 15,
    legend: "Venue des profondeurs, elle n'a jamais pardonné aux baigneurs.",
  },
  {
    id: 4,
    name: 'La Momie du grenier',
    type: 'Spectre',
    hp: 35,
    attack: 15,
    defense: 20,
    legend: 'Enroulée de bandelettes, elle attend dans la poussière.',
  },
  {
    id: 5,
    name: 'Le Loup-garou du brouillard',
    type: 'Bête',
    hp: 120,
    attack: 22,
    defense: 18,
    legend: "On l'entend hurler quand la brume monte du marais.",
  },
  {
    id: 6,
    name: 'Le Savant maudit',
    type: 'Savant',
    hp: 70,
    attack: 30,
    defense: 10,
    legend: 'Il voulait réveiller les morts. Il a réveillé pire.',
  },
]

// Setup store : ref = état, computed = valeurs déduites, fonctions = actions.
export const useBestiaryStore = defineStore('bestiary', () => {
  // Restaurer avant d’afficher une vue, même en arrivant directement sur /invoquer.
  const saved = loadBestiary()
  const creatures = ref(saved ? saved.creatures : initialCreatures.map((creature) => ({ ...creature })))
  // Les ids évitent de dupliquer les noms/statistiques des créatures favorites.
  const favoriteIds = ref(saved ? saved.favoriteIds : [])

  // Point de sauvegarde commun : aucun appel localStorage nécessaire dans les actions.
  watch(
    () => ({ creatures: creatures.value, favoriteIds: favoriteIds.value }),
    (state) => saveBestiary(state),
    // deep suit aussi les ajouts dans les tableaux ; immediate initialise la sauvegarde.
    // flush post regroupe les mutations synchrones (bannissement + retrait du favori).
    { deep: true, immediate: true, flush: 'post' },
  )

  // Ces valeurs se recalculent depuis l’état : aucun compteur à synchroniser.
  const favorites = computed(() =>
    creatures.value.filter((creature) => favoriteIds.value.includes(creature.id)),
  )
  const favoritesCount = computed(() => favorites.value.length)
  const totalHp = computed(() => favorites.value.reduce((sum, creature) => sum + creature.hp, 0))
  const totalAttack = computed(() =>
    favorites.value.reduce((sum, creature) => sum + creature.attack, 0),
  )
  // Éviter la division par zéro lorsque la liste des favoris est vide.
  const averageAttack = computed(() =>
    favoritesCount.value === 0 ? 0 : totalAttack.value / favoritesCount.value,
  )

  // Même action depuis une carte ou le panneau : ajouter ou retirer cet id de la sélection.
  function toggleFavorite(id) {
    // Seule une créature encore présente peut devenir favorite.
    if (!creatures.value.some((creature) => creature.id === id)) return

    if (favoriteIds.value.includes(id)) {
      favoriteIds.value = favoriteIds.value.filter((favoriteId) => favoriteId !== id)
    } else {
      favoriteIds.value.push(id)
    }
  }

  // filter remplace les tableaux : conserver un accès réactif au store dans les composants.
  function remove(id) {
    // Bannir retire aussi la référence éventuelle dans les favoris.
    creatures.value = creatures.value.filter((creature) => creature.id !== id)
    favoriteIds.value = favoriteIds.value.filter((favoriteId) => favoriteId !== id)
  }

  // Renvoie le nouvel id, ou null si les règles communes ne sont pas satisfaites.
  function add(creature) {
    if (Object.keys(validateCreature(creature)).length) return null

    // Un UUID ne dépend ni du nombre de cartes ni des monstres déjà bannis.
    let id = crypto.randomUUID()
    while (creatures.value.some((existing) => existing.id === id)) id = crypto.randomUUID()
    // Copier les champs prévus pour rester indépendant du brouillon réactif du formulaire.
    creatures.value.push({
      id,
      name: creature.name.trim(),
      type: creature.type,
      hp: creature.hp,
      attack: creature.attack,
      defense: creature.defense,
      legend: creature.legend.trim(),
    })
    return id
  }

  // Les refs retournées constituent l’état partagé, visible dans Vue DevTools.
  return {
    creatures, favoriteIds,
    favorites, favoritesCount, totalHp, totalAttack, averageAttack,
    toggleFavorite, remove, add,
  }
})
