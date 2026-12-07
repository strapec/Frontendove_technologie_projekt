<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useSpeciesStore } from '@/stores/species'
import { categoryLabels, temperamentLabels } from '@/utils/labels'

// :slug z URL prichádza ako prop (v routeri je props: true)
const props = defineProps({
  slug: { type: String, required: true },
})

const router = useRouter()
const speciesStore = useSpeciesStore()

const species = computed(() => speciesStore.getBySlug(props.slug))

const rows = computed(() => {
  const s = species.value
  if (!s) return []
  return [
    { label: 'Kategória', value: categoryLabels[s.category] },
    { label: 'Povaha', value: temperamentLabels[s.temperament] },
    { label: 'Teplota vody', value: `${s.minTemp}–${s.maxTemp} °C` },
    { label: 'pH', value: `${s.minPh}–${s.maxPh}` },
    { label: 'Dospelá veľkosť', value: `${s.adultSizeCm} cm` },
    { label: 'Min. objem akvária', value: `${s.minTankLiters} l` },
    { label: 'Chov v skupine', value: s.schooling ? `áno, min. ${s.minGroupSize} ks` : 'nie' },
    { label: 'Loví drobné ryby', value: s.eatsSmallFish ? 'áno' : 'nie' },
  ]
})

// Programová navigácia: router.push je to isté ako <RouterLink>
function close() {
  router.push({ name: 'species' })
}
</script>

<template>
  <v-card v-if="species">
    <v-card-item>
      <v-card-title>{{ species.name }}</v-card-title>
      <v-card-subtitle class="font-italic">{{ species.latinName }}</v-card-subtitle>
      <template #append>
        <v-btn icon="mdi-close" variant="text" aria-label="Zavrieť detail" @click="close" />
      </template>
    </v-card-item>
    <v-card-text>
      <p class="mb-4">{{ species.description }}</p>
      <v-table density="compact">
        <tbody>
          <tr v-for="row in rows" :key="row.label">
            <th class="text-left">{{ row.label }}</th>
            <td>{{ row.value }}</td>
          </tr>
        </tbody>
      </v-table>
    </v-card-text>
  </v-card>

  <v-card v-else class="pa-6 text-center">
    <v-icon icon="mdi-fish-off" size="48" color="primary" class="mb-2" />
    <p class="mb-4">Druh „{{ slug }}“ sa nenašiel.</p>
    <v-btn color="primary" @click="close">Späť na katalóg</v-btn>
  </v-card>
</template>
