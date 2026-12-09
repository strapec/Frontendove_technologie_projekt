<script setup>
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useAquariumStore } from '@/stores/aquarium'
import { useTaskStore } from '@/stores/task'
import TaskForm from '@/components/TaskForm.vue'
import TaskItem from '@/components/TaskItem.vue'

const aquariumStore = useAquariumStore()
const taskStore = useTaskStore()
const { aquariums } = storeToRefs(aquariumStore)
const { tasks } = storeToRefs(taskStore)

// 'all' = všetky akváriá, inak ID akvária
const selectedAquariumId = ref('all')
const showDone = ref(false)
const showDialog = ref(false)
// Zmena kľúča vytvorí formulár odznova (vyčistené polia)
const formKey = ref(0)

const aquariumItems = computed(() => [{ id: 'all', name: 'Všetky akváriá' }, ...aquariums.value])

// Ak je vybrané konkrétne akvárium, formulár ho už nebude pýtať
const formAquariumId = computed(() =>
  selectedAquariumId.value === 'all' ? null : selectedAquariumId.value,
)

// Filtrovanie podľa akvária a stavu, zoradené podľa termínu
const visibleTasks = computed(() =>
  tasks.value
    .filter((task) => selectedAquariumId.value === 'all' || task.aquariumId === selectedAquariumId.value)
    .filter((task) => showDone.value || !task.done)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate)),
)

function aquariumName(aquariumId) {
  return aquariumStore.getById(aquariumId)?.name ?? ''
}

function openDialog() {
  formKey.value++
  showDialog.value = true
}

function addTask(data) {
  taskStore.addTask(data)
  showDialog.value = false
}
</script>

<template>
  <div>
    <div class="d-flex flex-wrap align-center mb-2">
      <h1 class="text-h4">Údržba</h1>
      <v-spacer />
      <v-btn
        color="primary"
        prepend-icon="mdi-plus"
        :disabled="aquariums.length === 0"
        @click="openDialog"
      >
        Nová úloha
      </v-btn>
    </div>
    <p class="text-medium-emphasis mb-6">
      Úlohy a pripomienky: výmena vody, čistenie filtra a ďalšie.
    </p>

    <div v-if="aquariums.length > 0">
      <div class="d-flex flex-wrap align-center ga-4 mb-2">
        <v-select
          v-model="selectedAquariumId"
          :items="aquariumItems"
          item-title="name"
          item-value="id"
          label="Akvárium"
          density="comfortable"
          hide-details
          style="max-width: 320px"
        />
        <v-switch v-model="showDone" label="Zobraziť splnené" color="primary" hide-details />
      </div>

      <v-list v-if="visibleTasks.length > 0" max-width="700" lines="two">
        <TaskItem
          v-for="task in visibleTasks"
          :key="task.id"
          :task="task"
          :aquarium-name="aquariumName(task.aquariumId)"
          @toggle="taskStore.setDone"
          @remove="taskStore.removeTask"
        />
      </v-list>
      <p v-else class="text-medium-emphasis mt-4">Nenašli sa žiadne úlohy.</p>
    </div>
    <p v-else class="text-medium-emphasis">Najprv vytvor akvárium.</p>

    <v-dialog v-model="showDialog" max-width="500">
      <TaskForm :key="formKey" :aquarium-id="formAquariumId" @submit="addTask" @cancel="showDialog = false" />
    </v-dialog>
  </div>
</template>
