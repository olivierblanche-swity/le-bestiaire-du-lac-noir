import { validateCreature } from './creatureValidation.js'

export const STORAGE_KEY = 'black-lake-bestiary'
const STORAGE_VERSION = 1

function validId(id) {
  return (Number.isSafeInteger(id) && id > 0) || (typeof id === 'string' && id.length > 0)
}

export function loadBestiary() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return null
    const saved = JSON.parse(raw)
    // Une ancienne structure ou une sauvegarde abîmée repart des données initiales.
    if (!saved || saved.version !== STORAGE_VERSION ||
        !Array.isArray(saved.creatures) || !Array.isArray(saved.favoriteIds)) return null

    const ids = new Set()
    for (const creature of saved.creatures) {
      if (!creature || typeof creature !== 'object' || !validId(creature.id) ||
          ids.has(creature.id) || Object.keys(validateCreature(creature)).length) return null
      ids.add(creature.id)
    }
    return {
      // Un tableau vide est une sauvegarde valide : toutes les créatures ont été bannies.
      creatures: saved.creatures.map(({ id, name, type, hp, attack, defense, legend }) =>
        ({ id, name, type, hp, attack, defense, legend })),
      favoriteIds: [...new Set(saved.favoriteIds.filter((id) => ids.has(id)))],
    }
  } catch {
    // JSON illisible ou stockage interdit : l’application doit rester utilisable.
    return null
  }
}

export function saveBestiary(state) {
  try {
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
