// Créatures de départ utilisées si la sauvegarde est absente ou invalide.
// export permet au store d'importer ce tableau ; [] contient les objets créatures {}.
// id identifie une créature ; name et type servent à l'affichage.
// hp = points de vie, attack = attaque, defense = défense, legend = petit texte descriptif.
// Ces données ne sont pas les favoris : le store garde leurs ids dans un tableau séparé.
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

