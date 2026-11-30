export const creatureTypes = ['Lac', 'Marais', 'Spectre', 'Bête', 'Savant']

// Une seule définition des règles, utilisée par le formulaire et par le store.
// Aussi utilisée à la restauration dans bestiaryStorage.js pour contrôler les données sauvegardées.
// Contrat : objet créature en entrée ; {} si valide, sinon { champ: message }.
// Ne modifie pas l’entrée : le nettoyage avant ajout appartient au store.
export function validateCreature(creature) {
  const errors = {}
  const name = typeof creature.name === 'string' ? creature.name.trim() : ''
  if (name.length < 2 || name.length > 30) {
    errors.name = 'Saisis un nom de 2 à 30 caractères.'
  }
  if (!creatureTypes.includes(creature.type)) {
    errors.type = 'Choisis un type dans la liste.'
  }
  // Même contrôle pour les trois statistiques, avec leurs bornes respectives.
  for (const [field, label, min, max] of [
    ['hp', 'Les PV doivent être', 1, 200],
    ['attack', 'L’attaque doit être', 0, 50],
    ['defense', 'La défense doit être', 0, 50],
  ]) {
    // Number.isFinite refuse aussi les champs vides : '' ne devient pas 0.
    if (!Number.isFinite(creature[field]) || creature[field] < min || creature[field] > max) {
      errors[field] = `${label} un nombre entre ${min} et ${max}.`
    }
  }
  if (typeof creature.legend !== 'string' || creature.legend.length > 80) {
    errors.legend = 'La légende ne peut pas dépasser 80 caractères.'
  }
  return errors
}
