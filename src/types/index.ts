export type SpeciesCategory = 'fish' | 'invertebrate' | 'plant'
export type Temperament = 'peaceful' | 'semi-aggressive' | 'aggressive'
export type AquariumType = 'community' | 'species' | 'planted' | 'biotope'
export type TaskType = 'water-change' | 'filter-cleaning' | 'feeding' | 'testing' | 'other'

export interface Species {
  id: number
  name: string
  slug: string
  latinName: string
  category: SpeciesCategory
  temperament: Temperament
  minTemp: number
  maxTemp: number
  minPh: number
  maxPh: number
  adultSizeCm: number
  minTankLiters: number
  schooling: boolean
  minGroupSize: number
  /** Môže loviť menšie ryby (do cca 3 cm) */
  eatsSmallFish: boolean
  description: string
}

export interface Aquarium {
  id: number
  name: string
  volumeLiters: number
  type: AquariumType
  /** Formát YYYY-MM-DD */
  setupDate: string
  note: string
}

export interface Inhabitant {
  id: number
  aquariumId: number
  speciesId: number
  count: number
  /** Formát YYYY-MM-DD */
  addedAt: string
}

export interface Measurement {
  id: number
  aquariumId: number
  /** Formát YYYY-MM-DD */
  measuredAt: string
  temperature: number
  ph: number
  ammonia: number
  nitrite: number
  nitrate: number
}

export interface MaintenanceTask {
  id: number
  aquariumId: number
  title: string
  type: TaskType
  /** Formát YYYY-MM-DD */
  dueDate: string
  /** Ak je nastavené, po dokončení sa vytvorí nová úloha o X dní */
  repeatEveryDays: number | null
  done: boolean
  completedAt: string | null
}