import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Measurement } from '@/types'
import { nextId } from '@/utils/id'
import { addDays, todayIso } from '@/utils/date'

export const useMeasurementStore = defineStore('measurement', () => {
  const measurements = ref<Measurement[]>([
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
  ])

  /** Merania akvária zoradené od najstaršieho po najnovšie. */
  function getByAquarium(aquariumId: number): Measurement[] {
    return measurements.value
      .filter((m) => m.aquariumId === aquariumId)
      .sort((a, b) => a.measuredAt.localeCompare(b.measuredAt))
  }

  function getLatest(aquariumId: number): Measurement | undefined {
    const list = getByAquarium(aquariumId)
    return list[list.length - 1]
  }

  function addMeasurement(data: Omit<Measurement, 'id'>) {
    measurements.value.push({ id: nextId(measurements.value), ...data })
  }

  function removeMeasurement(id: number) {
    const index = measurements.value.findIndex((m) => m.id === id)
    if (index !== -1) measurements.value.splice(index, 1)
  }

  function removeByAquarium(aquariumId: number) {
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