import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Inhabitant } from '@/types'
import { nextId } from '@/utils/id'
import { todayIso } from '@/utils/date'

export const useInhabitantStore = defineStore('inhabitant', () => {
  // Ukážkoví obyvatelia: druh 1 = neónka obyčajná, druh 12 = korydoras panda
  const inhabitants = ref<Inhabitant[]>([
    { id: 1, aquariumId: 1, speciesId: 1, count: 8, addedAt: todayIso() },
    { id: 2, aquariumId: 1, speciesId: 12, count: 6, addedAt: todayIso() },
  ])

  function getByAquarium(aquariumId: number): Inhabitant[] {
    return inhabitants.value.filter((i) => i.aquariumId === aquariumId)
  }

  /** Ak už druh v akváriu je, len zvýši počet. */
  function addInhabitant(aquariumId: number, speciesId: number, count: number) {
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

  function updateCount(id: number, count: number) {
    const inhabitant = inhabitants.value.find((i) => i.id === id)
    if (inhabitant && count > 0) inhabitant.count = count
  }

  function removeInhabitant(id: number) {
    const index = inhabitants.value.findIndex((i) => i.id === id)
    if (index !== -1) inhabitants.value.splice(index, 1)
  }

  function removeByAquarium(aquariumId: number) {
    inhabitants.value = inhabitants.value.filter((i) => i.aquariumId !== aquariumId)
  }

  return {
    inhabitants,
    getByAquarium,
    addInhabitant,
    updateCount,
    removeInhabitant,
    removeByAquarium,
  }
})