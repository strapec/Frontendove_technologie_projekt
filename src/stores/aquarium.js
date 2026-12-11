import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { nextId } from '@/utils/id'
import { loadFromStorage, saveToStorage } from '@/utils/storage'
import { addDays, todayIso } from '@/utils/date'
import { calculateStocking, findWarnings } from '@/utils/compatibility'
import { useInhabitantStore } from './inhabitant'
import { useMeasurementStore } from './measurement'
import { useTaskStore } from './task'

// Akvárium: { id, name, volumeLiters, type, setupDate, note }
// type je 'community' | 'species' | 'planted' | 'biotope'
export const useAquariumStore = defineStore('aquarium', () => {
  // Predvolené (ukážkové) dáta sa použijú len vtedy, ak v localStorage ešte nič nie je
  const aquariums = ref(
    loadFromStorage('aquariums', [
      {
        id: 1,
        name: 'Obývačka',
        volumeLiters: 120,
        type: 'community',
        setupDate: addDays(todayIso(), -60),
        note: 'Ukážkové akvárium, môžeš ho kedykoľvek zmazať.',
      },
    ]),
  )

  // Každá zmena (aj vnútri objektov) sa uloží do localStorage
  watch(aquariums, (value) => saveToStorage('aquariums', value), { deep: true })

  function getById(id) {
    return aquariums.value.find((a) => a.id === id)
  }

  function addAquarium(data) {
    const id = nextId(aquariums.value)
    aquariums.value.push({ id, ...data })
    return id
  }

  function updateAquarium(id, data) {
    const aquarium = getById(id)
    if (aquarium) Object.assign(aquarium, data)
  }

  // Pri zmazaní akvária zmažeme aj všetko, čo k nemu patrí
  function removeAquarium(id) {
    const index = aquariums.value.findIndex((a) => a.id === id)
    if (index === -1) return
    aquariums.value.splice(index, 1)

    useInhabitantStore().removeByAquarium(id)
    useMeasurementStore().removeByAquarium(id)
    useTaskStore().removeByAquarium(id)
  }

  // Obsadenie akvária: { totalCm, percent, status } alebo null, ak akvárium neexistuje
  function getStocking(id) {
    const aquarium = getById(id)
    if (!aquarium) return null
    return calculateStocking(aquarium, useInhabitantStore().getRowsByAquarium(id))
  }

  // Upozornenia na kompatibilitu druhov v akváriu
  function getWarnings(id) {
    const aquarium = getById(id)
    if (!aquarium) return []
    return findWarnings(aquarium, useInhabitantStore().getRowsByAquarium(id))
  }

  return {
    aquariums,
    getById,
    addAquarium,
    updateAquarium,
    removeAquarium,
    getStocking,
    getWarnings,
  }
})
