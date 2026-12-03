import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Aquarium } from '@/types'
import { nextId } from '@/utils/id'
import { addDays, todayIso } from '@/utils/date'
import { useInhabitantStore } from './inhabitant'
import { useMeasurementStore } from './measurement'
import { useTaskStore } from './task'

export const useAquariumStore = defineStore('aquarium', () => {
  const aquariums = ref<Aquarium[]>([
    {
      id: 1,
      name: 'Obývačka',
      volumeLiters: 120,
      type: 'community',
      setupDate: addDays(todayIso(), -60),
      note: 'Ukážkové akvárium, môžeš ho kedykoľvek zmazať.',
    },
  ])

  function getById(id: number): Aquarium | undefined {
    return aquariums.value.find((a) => a.id === id)
  }

  function addAquarium(data: Omit<Aquarium, 'id'>): number {
    const id = nextId(aquariums.value)
    aquariums.value.push({ id, ...data })
    return id
  }

  function updateAquarium(id: number, data: Partial<Omit<Aquarium, 'id'>>) {
    const aquarium = getById(id)
    if (aquarium) Object.assign(aquarium, data)
  }

  function removeAquarium(id: number) {
    const index = aquariums.value.findIndex((a) => a.id === id)
    if (index === -1) return
    aquariums.value.splice(index, 1)

    useInhabitantStore().removeByAquarium(id)
    useMeasurementStore().removeByAquarium(id)
    useTaskStore().removeByAquarium(id)
  }

  return { aquariums, getById, addAquarium, updateAquarium, removeAquarium }
})