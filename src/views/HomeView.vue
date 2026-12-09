<script setup>
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useAquariumStore } from '@/stores/aquarium'
import { useInhabitantStore } from '@/stores/inhabitant'
import { useSpeciesStore } from '@/stores/species'
import { useTaskStore } from '@/stores/task'
import AquariumCard from '@/components/AquariumCard.vue'
import AquariumForm from '@/components/AquariumForm.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import TaskItem from '@/components/TaskItem.vue'

const router = useRouter()
const aquariumStore = useAquariumStore()
const inhabitantStore = useInhabitantStore()
const { aquariums } = storeToRefs(aquariumStore)
const { inhabitants } = storeToRefs(inhabitantStore)
const { speciesCount } = storeToRefs(useSpeciesStore())
const taskStore = useTaskStore()
const { overdueTasks } = storeToRefs(taskStore)

const showAddDialog = ref(false)
const showDeleteDialog = ref(false)
const aquariumToDelete = ref(null)
// Zmena kľúča vytvorí formulár odznova (vyčistené polia)
const formKey = ref(0)

const totalInhabitants = computed(() =>
  inhabitants.value.reduce((sum, inhabitant) => sum + inhabitant.count, 0),
)

const deleteText = computed(() =>
  aquariumToDelete.value
    ? `Naozaj chceš zmazať akvárium „${aquariumToDelete.value.name}“? Zmažú sa aj jeho obyvatelia, merania a úlohy.`
    : '',
)

function countInhabitants(aquariumId) {
  return inhabitantStore.getByAquarium(aquariumId).reduce((sum, i) => sum + i.count, 0)
}

function aquariumName(aquariumId) {
  return aquariumStore.getById(aquariumId)?.name ?? ''
}

function openAddDialog() {
  formKey.value++
  showAddDialog.value = true
}

function addAquarium(data) {
  const id = aquariumStore.addAquarium(data)
  showAddDialog.value = false
  router.push({ name: 'aquarium-detail', params: { id } })
}

function askDelete(aquarium) {
  aquariumToDelete.value = aquarium
  showDeleteDialog.value = true
}

function deleteAquarium() {
  if (aquariumToDelete.value) aquariumStore.removeAquarium(aquariumToDelete.value.id)
  aquariumToDelete.value = null
}
</script>

<template>
  <div>
    <div class="d-flex flex-wrap align-center mb-2">
      <h1 class="text-h4">Vitaj v AquaLogu</h1>
      <v-spacer />
      <v-btn color="primary" prepend-icon="mdi-plus" @click="openAddDialog">Nové akvárium</v-btn>
    </div>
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

    <v-row v-if="aquariums.length > 0">
      <v-col v-for="aquarium in aquariums" :key="aquarium.id" cols="12" sm="6" lg="4">
        <AquariumCard
          :aquarium="aquarium"
          :inhabitant-count="countInhabitants(aquarium.id)"
          :warning-count="aquariumStore.getWarnings(aquarium.id).length"
          @delete="askDelete"
        />
      </v-col>
    </v-row>
    <p v-else class="text-medium-emphasis">Nenašli sa žiadne akváriá.</p>

    <div v-if="overdueTasks.length > 0" class="mt-8">
      <h2 class="text-h6 mb-2">Úlohy po termíne</h2>
      <v-list max-width="700" lines="two">
        <TaskItem
          v-for="task in overdueTasks"
          :key="task.id"
          :task="task"
          :aquarium-name="aquariumName(task.aquariumId)"
          @toggle="taskStore.setDone"
          @remove="taskStore.removeTask"
        />
      </v-list>
    </div>

    <v-dialog v-model="showAddDialog" max-width="500">
      <AquariumForm :key="formKey" @submit="addAquarium" @cancel="showAddDialog = false" />
    </v-dialog>

    <ConfirmDialog
      v-model="showDeleteDialog"
      title="Zmazať akvárium"
      :text="deleteText"
      confirm-label="Zmazať"
      @confirm="deleteAquarium"
    />
  </div>
</template>
