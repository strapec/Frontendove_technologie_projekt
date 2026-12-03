<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useAquariumStore } from '@/stores/aquarium'
import { useInhabitantStore } from '@/stores/inhabitant'
import { useSpeciesStore } from '@/stores/species'
import { useTaskStore } from '@/stores/task'

const aquariumStore = useAquariumStore()
const { aquariums } = storeToRefs(aquariumStore)
const { inhabitants } = storeToRefs(useInhabitantStore())
const { speciesCount } = storeToRefs(useSpeciesStore())
const { overdueTasks } = storeToRefs(useTaskStore())

const totalInhabitants = computed(() =>
  inhabitants.value.reduce((sum, inhabitant) => sum + inhabitant.count, 0),
)
</script>

<template>
  <div>
    <h1 class="text-h4 mb-2">Vitaj v AquaLogu</h1>
    <p class="text-medium-emphasis mb-6">
      Spravuj svoje akváriá, obyvateľov, parametre vody a údržbu na jednom mieste.
    </p>

    <v-row class="mb-4">
      <v-col cols="12" sm="6" md="3">
        <v-card class="pa-4 text-center">
          <div class="text-h4">{{ aquariums.length }}</div>
          <div class="text-medium-emphasis">Akváriá</div>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card class="pa-4 text-center">
          <div class="text-h4">{{ totalInhabitants }}</div>
          <div class="text-medium-emphasis">Obyvatelia (kusy)</div>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card class="pa-4 text-center">
          <div class="text-h4">{{ speciesCount }}</div>
          <div class="text-medium-emphasis">Druhy v katalógu</div>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card class="pa-4 text-center">
          <div class="text-h4" :class="{ 'text-error': overdueTasks.length > 0 }">
            {{ overdueTasks.length }}
          </div>
          <div class="text-medium-emphasis">Úlohy po termíne</div>
        </v-card>
      </v-col>
    </v-row>

    <div v-if="aquariums.length > 0">
      <v-card v-for="aquarium in aquariums" :key="aquarium.id" class="mb-3" max-width="500">
        <v-card-title>{{ aquarium.name }}</v-card-title>
        <v-card-subtitle>{{ aquarium.volumeLiters }} l</v-card-subtitle>
        <v-card-actions>
          <v-btn color="primary" :to="{ name: 'aquarium-detail', params: { id: aquarium.id } }">
            Otvoriť detail
          </v-btn>
          <v-btn color="error" variant="text" @click="aquariumStore.removeAquarium(aquarium.id)">
            Zmazať
          </v-btn>
        </v-card-actions>
      </v-card>
    </div>
    <p v-else class="text-medium-emphasis">Nenašli sa žiadne akváriá.</p>
  </div>
</template>