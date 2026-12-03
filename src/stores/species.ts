import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import dataSpecies from '@/data/species.json'
import type { Species, SpeciesCategory } from '@/types'

export const useSpeciesStore = defineStore('species', () => {
  // Rovnaký princíp ako v 8. týždni: JSON má obalový objekt, vyberieme z neho pole
  const species = ref<Species[]>(dataSpecies.species as Species[])

  const speciesCount = computed(() => species.value.length)

  function getById(id: number): Species | undefined {
    return species.value.find((s) => s.id === id)
  }

  function getBySlug(slug: string): Species | undefined {
    return species.value.find((s) => s.slug === slug)
  }

  function filterSpecies(query: string, category: SpeciesCategory | null): Species[] {
    const q = query.trim().toLowerCase()
    return species.value.filter((s) => {
      const matchesCategory = category === null || s.category === category
      const matchesQuery =
        q === '' ||
        s.name.toLowerCase().includes(q) ||
        s.latinName.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })
  }

  return { species, speciesCount, getById, getBySlug, filterSpecies }
})