<script setup>
import { ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useAquariumStore } from '@/stores/aquarium'
import MeasurementPanel from '@/components/MeasurementPanel.vue'

const { aquariums } = storeToRefs(useAquariumStore())

const selectedId = ref(aquariums.value[0]?.id ?? null)

// Ak sa vybrané akvárium zmaže, vyberieme prvé zostávajúce
watch(
  aquariums,
  (list) => {
    if (!list.some((a) => a.id === selectedId.value)) selectedId.value = list[0]?.id ?? null
  },
  { deep: true },
)
</script>

<template>
  <div>
    <h1 class="text-h4 mb-2">Meranie vody</h1>
    <p class="text-medium-emphasis mb-6">Zápis hodnôt (pH, teplota, NO₂) a grafy ich vývoja.</p>

    <div v-if="aquariums.length > 0">
      <v-select
        v-model="selectedId"
        :items="aquariums"
        item-title="name"
        item-value="id"
        label="Akvárium"
        density="comfortable"
        style="max-width: 320px"
      />
      <MeasurementPanel v-if="selectedId !== null" :aquarium-id="selectedId" />
    </div>
    <p v-else class="text-medium-emphasis">Nenašli sa žiadne akváriá.</p>
  </div>
</template>
