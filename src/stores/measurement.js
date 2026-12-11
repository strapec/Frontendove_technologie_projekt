import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { nextId } from '@/utils/id'
import { loadFromStorage, saveToStorage } from '@/utils/storage'
import { addDays, todayIso } from '@/utils/date'

// Meranie: { id, aquariumId, measuredAt, temperature, ph, ammonia, nitrite, nitrate }
export const useMeasurementStore = defineStore('measurement', () => {
  // Predvolené (ukážkové) dáta sa použijú len vtedy, ak v localStorage ešte nič nie je
  const measurements = ref(
    loadFromStorage('measurements', [
      {
        id: 1,
        aquariumId: 1,
        measuredAt: addDays(todayIso(), -7),
        temperature: 24.5,
        ph: 7.1,
        ammonia: 0,
        nitrite: 0,
        nitrate: 10,
      },
      {
        id: 2,
        aquariumId: 1,
        measuredAt: addDays(todayIso(), -3),
        temperature: 24.8,
        ph: 7.0,
        ammonia: 0,
        nitrite: 0.1,
        nitrate: 15,
      },
    ]),
  )

  // Každá zmena (aj vnútri objektov) sa uloží do localStorage
  watch(measurements, (value) => saveToStorage('measurements', value), { deep: true })

  // Merania akvária zoradené od najstaršieho po najnovšie
  function getByAquarium(aquariumId) {
    return measurements.value
      .filter((m) => m.aquariumId === aquariumId)
      .sort((a, b) => a.measuredAt.localeCompare(b.measuredAt))
  }

  function getLatest(aquariumId) {
    const list = getByAquarium(aquariumId)
    return list[list.length - 1]
  }

  function addMeasurement(data) {
    measurements.value.push({ id: nextId(measurements.value), ...data })
  }

  function removeMeasurement(id) {
    const index = measurements.value.findIndex((m) => m.id === id)
    if (index !== -1) measurements.value.splice(index, 1)
  }

  function removeByAquarium(aquariumId) {
    measurements.value = measurements.value.filter((m) => m.aquariumId !== aquariumId)
  }

  return {
    measurements,
    getByAquarium,
    getLatest,
    addMeasurement,
    removeMeasurement,
    removeByAquarium,
  }
})
