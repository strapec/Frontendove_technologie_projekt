<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAquariumStore } from '@/stores/aquarium'
import { useInhabitantStore } from '@/stores/inhabitant'
import { useSpeciesStore } from '@/stores/species'
import { aquariumTypeLabels } from '@/utils/labels'

// :id z URL prichádza ako prop (v routeri je props: true), vždy ako reťazec
const props = defineProps({
  id: { type: String, required: true },
})

const router = useRouter()
const aquariumStore = useAquariumStore()
const inhabitantStore = useInhabitantStore()
const speciesStore = useSpeciesStore()

const aquariumId = computed(() => Number(props.id))
const aquarium = computed(() => aquariumStore.getById(aquariumId.value))

const inhabitantRows = computed(() =>
  inhabitantStore.getByAquarium(aquariumId.value).map((inhabitant) => ({
    id: inhabitant.id,
    count: inhabitant.count,
    species: speciesStore.getById(inhabitant.speciesId),
  })),
)

function goBack() {
  router.push({ name: 'dashboard' })
}
</script>

<template>
  <div>
    <v-btn variant="text" prepend-icon="mdi-arrow-left" class="mb-4" @click="goBack">
      Späť na dashboard
    </v-btn>

    <div v-if="aquarium">
      <h1 class="text-h4 mb-2">{{ aquarium.name }}</h1>
      <p class="text-medium-emphasis mb-4">
        {{ aquarium.volumeLiters }} l · {{ aquariumTypeLabels[aquarium.type] }} · založené
        {{ aquarium.setupDate }}
      </p>
      <p v-if="aquarium.note" class="mb-6">{{ aquarium.note }}</p>

      <h2 class="text-h6 mb-2">Obyvatelia</h2>
      <v-list v-if="inhabitantRows.length > 0" max-width="500" lines="two">
        <v-list-item
          v-for="row in inhabitantRows"
          :key="row.id"
          :title="row.species?.name ?? 'Neznámy druh'"
          :subtitle="row.species?.latinName"
        >
          <template #append>{{ row.count }} ks</template>
        </v-list-item>
      </v-list>
      <p v-else class="text-medium-emphasis">V tomto akváriu zatiaľ nikto nežije.</p>
    </div>

    <div v-else class="text-center mt-8">
      <v-icon icon="mdi-fish-off" size="64" color="primary" class="mb-2" />
      <h1 class="text-h5">Akvárium sa nenašlo</h1>
      <p class="text-medium-emphasis">Akvárium s ID {{ id }} neexistuje.</p>
    </div>
  </div>
</template>