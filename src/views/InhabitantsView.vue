<script setup>
import { storeToRefs } from 'pinia'
import { useAquariumStore } from '@/stores/aquarium'
import { useInhabitantStore } from '@/stores/inhabitant'
import InhabitantItem from '@/components/InhabitantItem.vue'

const { aquariums } = storeToRefs(useAquariumStore())
const inhabitantStore = useInhabitantStore()
</script>

<template>
  <div>
    <h1 class="text-h4 mb-2">Obyvatelia</h1>
    <p class="text-medium-emphasis mb-6">Ryby, kôrovce a rastliny vo všetkých akváriách.</p>

    <div v-if="aquariums.length > 0">
      <section v-for="aquarium in aquariums" :key="aquarium.id" class="mb-6">
        <v-btn
          variant="text"
          append-icon="mdi-chevron-right"
          :to="{ name: 'aquarium-detail', params: { id: aquarium.id } }"
        >
          {{ aquarium.name }}
        </v-btn>
        <v-list
          v-if="inhabitantStore.getByAquarium(aquarium.id).length > 0"
          max-width="600"
          lines="two"
        >
          <InhabitantItem
            v-for="row in inhabitantStore.getRowsByAquarium(aquarium.id)"
            :key="row.id"
            :row="row"
            @update-count="inhabitantStore.updateCount"
            @remove="inhabitantStore.removeInhabitant"
          />
        </v-list>
        <p v-else class="text-medium-emphasis ml-4">V tomto akváriu zatiaľ nikto nežije.</p>
      </section>
    </div>
    <p v-else class="text-medium-emphasis">Nenašli sa žiadne akváriá.</p>
  </div>
</template>
