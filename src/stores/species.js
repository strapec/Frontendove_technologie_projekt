import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import dataSpecies from '@/data/species.json'

// Druh: { id, name, slug, latinName, category, temperament, minTemp, maxTemp,
//         minPh, maxPh, adultSizeCm, minTankLiters, schooling, minGroupSize,
//         eatsSmallFish, description }
export const useSpeciesStore = defineStore('species', () => {
  // JSON má obalový objekt { species: [...] }, vyberieme z neho pole
  const species = ref(dataSpecies.species)

  const speciesCount = computed(() => species.value.length)

  function getById(id) {
    return species.value.find((s) => s.id === id)
  }

  function getBySlug(slug) {
    return species.value.find((s) => s.slug === slug)
  }

  // category je 'fish' | 'invertebrate' | 'plant' alebo null (všetky)
  function filterSpecies(query, category) {
    const q = query.trim().toLowerCase()
    return species.value.filter((s) => {
      const matchesCategory = category === null || s.category === category
      const matchesQuery =
        q === '' || s.name.toLowerCase().includes(q) || s.latinName.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })
  }

  return { species, speciesCount, getById, getBySlug, filterSpecies }
})
