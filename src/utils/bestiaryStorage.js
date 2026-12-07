import { validateCreature } from './creatureValidation.js'
// Adaptateur JSON/localStorage appelé par le store, sans dépendance aux composants.
// Format : { version, creatures, favoriteIds }, jamais les valeurs calculées.

// Clé = nom de la sauvegarde dans le navigateur, pour l'origine actuelle du site.
export const STORAGE_KEY = 'black-lake-bestiary'
const STORAGE_VERSION = 1
// Faire évoluer cette version si le format change : les versions inconnues sont rejetées.

function validId(id) {
  // Nombres pour le registre initial, chaînes UUID pour les invocations.
  return (Number.isSafeInteger(id) && id > 0) || (typeof id === 'string' && id.length > 0)
}

// État vérifié en retour, ou null pour laisser le store choisir les données de départ.
export function loadBestiary() {
  try {
    // localStorage conserve du texte entre les rechargements ; getItem lit ce texte.
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return null
    // JSON.parse transforme le texte JSON en objet JavaScript ; un texte invalide provoque une erreur.
    const saved = JSON.parse(raw)
    // Une ancienne structure ou une sauvegarde abîmée repart des données initiales.
    if (!saved || saved.version !== STORAGE_VERSION ||
        !Array.isArray(saved.creatures) || !Array.isArray(saved.favoriteIds)) return null

    // Un JSON lisible n’est pas forcément valide : vérifier les créatures et les ids uniques.
    // Un Set garde des valeurs uniques : has vérifie la présence, add enregistre un id.
    const ids = new Set()
    for (const creature of saved.creatures) {
      if (!creature || typeof creature !== 'object' || !validId(creature.id) ||
          ids.has(creature.id) || Object.keys(validateCreature(creature)).length) return null
      ids.add(creature.id)
    }
    return {
      // Un tableau vide est une sauvegarde valide : toutes les créatures ont été bannies.
      // La déstructuration extrait les champs autorisés ; map crée les nouveaux objets.
      creatures: saved.creatures.map(({ id, name, type, hp, attack, defense, legend }) =>
        ({ id, name, type, hp, attack, defense, legend })),
      // Retirer les références orphelines et les doublons avant de recréer le store.
      // filter garde les ids existants, Set supprime les doublons, ... recrée un tableau.
      favoriteIds: [...new Set(saved.favoriteIds.filter((id) => ids.has(id)))],
    }
  } catch {
    // JSON illisible ou stockage interdit : l’application doit rester utilisable.
    return null
  }
}

// false en cas d’échec d’écriture ; l’état Pinia reste disponible en mémoire vive.
export function saveBestiary(state) {
  try {
    // JSON.stringify transforme l'objet en texte ; setItem l'enregistre sous la clé choisie.
    // Seules les données sont sauvegardées : les computed seront recalculés.
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      version: STORAGE_VERSION,
      creatures: state.creatures,
      favoriteIds: state.favoriteIds,
    }))
    return true
  } catch {
    // Par exemple, quota atteint : les actions continuent en mémoire vive.
    return false
  }
}
