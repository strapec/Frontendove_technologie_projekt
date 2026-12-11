import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { nextId } from '@/utils/id'
import { loadFromStorage, saveToStorage } from '@/utils/storage'
import { todayIso } from '@/utils/date'
import { useSpeciesStore } from './species'

// Obyvateľ: { id, aquariumId, speciesId, count, addedAt }
export const useInhabitantStore = defineStore('inhabitant', () => {
  // Ukážkoví obyvatelia: druh 1 = neónka obyčajná, druh 12 = korydoras panda
  // Predvolené (ukážkové) dáta sa použijú len vtedy, ak v localStorage ešte nič nie je
  const inhabitants = ref(
    loadFromStorage('inhabitants', [
      { id: 1, aquariumId: 1, speciesId: 1, count: 8, addedAt: todayIso() },
      { id: 2, aquariumId: 1, speciesId: 12, count: 6, addedAt: todayIso() },
    ]),
  )

  // Každá zmena (aj vnútri objektov) sa uloží do localStorage
  watch(inhabitants, (value) => saveToStorage('inhabitants', value), { deep: true })

  function getByAquarium(aquariumId) {
    return inhabitants.value.filter((i) => i.aquariumId === aquariumId)
  }

  // Obyvatelia akvária spolu s údajmi o druhu (pre zobrazenie v zozname)
  function getRowsByAquarium(aquariumId) {
    const speciesStore = useSpeciesStore()
    return getByAquarium(aquariumId).map((inhabitant) => ({
      id: inhabitant.id,
      count: inhabitant.count,
      species: speciesStore.getById(inhabitant.speciesId),
    }))
  }

  // Ak už druh v akváriu je, len zvýši počet
  function addInhabitant(aquariumId, speciesId, count) {
    const existing = inhabitants.value.find(
      (i) => i.aquariumId === aquariumId && i.speciesId === speciesId,
    )
    if (existing) {
      existing.count += count
      return
    }
    inhabitants.value.push({
      id: nextId(inhabitants.value),
      aquariumId,
      speciesId,
      count,
      addedAt: todayIso(),
    })
  }

  function updateCount(id, count) {
    const inhabitant = inhabitants.value.find((i) => i.id === id)
    if (inhabitant && count > 0) inhabitant.count = count
  }

  function removeInhabitant(id) {
    const index = inhabitants.value.findIndex((i) => i.id === id)
    if (index !== -1) inhabitants.value.splice(index, 1)
  }

  function removeByAquarium(aquariumId) {
    inhabitants.value = inhabitants.value.filter((i) => i.aquariumId !== aquariumId)
  }

  return {
    inhabitants,
    getByAquarium,
    getRowsByAquarium,
    addInhabitant,
    updateCount,
    removeInhabitant,
    removeByAquarium,
  }
})
