import { ref } from 'vue'
import { defineStore } from 'pinia'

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

export const useBestiaryStore = defineStore('bestiary', () => {
  // Copier chaque objet préserve le tableau de départ quand le store évolue.
  const creatures = ref(initialCreatures.map((creature) => ({ ...creature })))
  const favoriteIds = ref([])

  // Les refs retournées constituent l’état partagé, visible dans Vue DevTools.
  return { creatures, favoriteIds }
})

// Étapes suivantes :
// Calculs : favorites, favoritesCount, totalHp, totalAttack, averageAttack.
// Actions : toggleFavorite(id), remove(id), add(creature).
// Persistance : sauvegarder et restaurer les données avec localStorage.
