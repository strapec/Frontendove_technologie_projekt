import type { AquariumType, SpeciesCategory, TaskType, Temperament } from '@/types'

export const aquariumTypeLabels: Record<AquariumType, string> = {
  community: 'Spoločenské',
  species: 'Druhové',
  planted: 'Rastlinné',
  biotope: 'Biotop',
}

export const categoryLabels: Record<SpeciesCategory, string> = {
  fish: 'Ryba',
  invertebrate: 'Bezstavovec',
  plant: 'Rastlina',
}

export const temperamentLabels: Record<Temperament, string> = {
  peaceful: 'Pokojný',
  'semi-aggressive': 'Polo-agresívny',
  aggressive: 'Agresívny',
}

export const taskTypeLabels: Record<TaskType, string> = {
  'water-change': 'Výmena vody',
  'filter-cleaning': 'Čistenie filtra',
  feeding: 'Kŕmenie',
  testing: 'Testovanie vody',
  other: 'Iné',
}