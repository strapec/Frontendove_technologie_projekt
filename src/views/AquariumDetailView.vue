<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAquariumStore } from '@/stores/aquarium'
import { useInhabitantStore } from '@/stores/inhabitant'
import { useTaskStore } from '@/stores/task'
import { aquariumTypeLabels } from '@/utils/labels'
import AquariumForm from '@/components/AquariumForm.vue'
import CompatibilityPanel from '@/components/CompatibilityPanel.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import InhabitantForm from '@/components/InhabitantForm.vue'
import InhabitantItem from '@/components/InhabitantItem.vue'
import MeasurementPanel from '@/components/MeasurementPanel.vue'
import TaskForm from '@/components/TaskForm.vue'
import TaskItem from '@/components/TaskItem.vue'

// :id z URL prichádza ako prop (v routeri je props: true), vždy ako reťazec
const props = defineProps({
  id: { type: String, required: true },
})

const router = useRouter()
const aquariumStore = useAquariumStore()
const inhabitantStore = useInhabitantStore()
const taskStore = useTaskStore()

const aquariumId = computed(() => Number(props.id))
const aquarium = computed(() => aquariumStore.getById(aquariumId.value))
const inhabitantRows = computed(() => inhabitantStore.getRowsByAquarium(aquariumId.value))
const stocking = computed(() => aquariumStore.getStocking(aquariumId.value))
const warnings = computed(() => aquariumStore.getWarnings(aquariumId.value))
const tasks = computed(() => taskStore.getByAquarium(aquariumId.value))

const showEditDialog = ref(false)
const showInhabitantDialog = ref(false)
const showTaskDialog = ref(false)
const showDeleteDialog = ref(false)
// Zmena kľúča vytvorí formulár odznova (vyčistené polia)
const formKey = ref(0)

function openEditDialog() {
  formKey.value++
  showEditDialog.value = true
}

function openInhabitantDialog() {
  formKey.value++
  showInhabitantDialog.value = true
}

function openTaskDialog() {
  formKey.value++
  showTaskDialog.value = true
}

function updateAquarium(data) {
  aquariumStore.updateAquarium(aquariumId.value, data)
  showEditDialog.value = false
}

function addInhabitant(data) {
  inhabitantStore.addInhabitant(aquariumId.value, data.speciesId, data.count)
  showInhabitantDialog.value = false
}

function addTask(data) {
  taskStore.addTask(data)
  showTaskDialog.value = false
}

function deleteAquarium() {
  aquariumStore.removeAquarium(aquariumId.value)
  router.push({ name: 'dashboard' })
}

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
      <div class="d-flex flex-wrap align-center mb-2">
        <h1 class="text-h4">{{ aquarium.name }}</h1>
        <v-spacer />
        <v-btn prepend-icon="mdi-pencil" class="mr-2" @click="openEditDialog">Upraviť</v-btn>
        <v-btn
          color="error"
          variant="outlined"
          prepend-icon="mdi-delete-outline"
          @click="showDeleteDialog = true"
        >
          Zmazať
        </v-btn>
      </div>
      <p class="text-medium-emphasis mb-4">
        {{ aquarium.volumeLiters }} l · {{ aquariumTypeLabels[aquarium.type] }} · založené
        {{ aquarium.setupDate }}
      </p>
      <p v-if="aquarium.note" class="mb-6">{{ aquarium.note }}</p>

      <div class="d-flex align-center mb-2">
        <h2 class="text-h6">Obyvatelia</h2>
        <v-spacer />
        <v-btn color="primary" prepend-icon="mdi-plus" @click="openInhabitantDialog">
          Pridať obyvateľa
        </v-btn>
      </div>
      <v-list v-if="inhabitantRows.length > 0" max-width="600" lines="two">
        <InhabitantItem
          v-for="row in inhabitantRows"
          :key="row.id"
          :row="row"
          @update-count="inhabitantStore.updateCount"
          @remove="inhabitantStore.removeInhabitant"
        />
      </v-list>
      <p v-else class="text-medium-emphasis">V tomto akváriu zatiaľ nikto nežije.</p>

      <h2 class="text-h6 mt-8 mb-2">Obsadenie a kompatibilita</h2>
      <div class="mb-2" style="max-width: 600px">
        <CompatibilityPanel :stocking="stocking" :warnings="warnings" />
      </div>

      <div class="d-flex align-center mt-8 mb-2">
        <h2 class="text-h6">Údržba</h2>
        <v-spacer />
        <v-btn color="primary" prepend-icon="mdi-plus" @click="openTaskDialog">Pridať úlohu</v-btn>
      </div>
      <v-list v-if="tasks.length > 0" max-width="700" lines="two">
        <TaskItem
          v-for="task in tasks"
          :key="task.id"
          :task="task"
          @toggle="taskStore.setDone"
          @remove="taskStore.removeTask"
        />
      </v-list>
      <p v-else class="text-medium-emphasis">Pre toto akvárium nie sú žiadne úlohy.</p>

      <h2 class="text-h6 mt-8 mb-2">Meranie vody</h2>
      <MeasurementPanel :aquarium-id="aquariumId" />

      <v-dialog v-model="showEditDialog" max-width="500">
        <AquariumForm
          :key="formKey"
          :aquarium="aquarium"
          @submit="updateAquarium"
          @cancel="showEditDialog = false"
        />
      </v-dialog>

      <v-dialog v-model="showTaskDialog" max-width="500">
        <TaskForm
          :key="formKey"
          :aquarium-id="aquariumId"
          @submit="addTask"
          @cancel="showTaskDialog = false"
        />
      </v-dialog>

      <v-dialog v-model="showInhabitantDialog" max-width="500">
        <InhabitantForm
          :key="formKey"
          @submit="addInhabitant"
          @cancel="showInhabitantDialog = false"
        />
      </v-dialog>

      <ConfirmDialog
        v-model="showDeleteDialog"
        title="Zmazať akvárium"
        :text="`Naozaj chceš zmazať akvárium „${aquarium.name}“? Zmažú sa aj jeho obyvatelia, merania a úlohy.`"
        confirm-label="Zmazať"
        @confirm="deleteAquarium"
      />
    </div>

    <div v-else class="text-center mt-8">
      <v-icon icon="mdi-fish-off" size="64" color="primary" class="mb-2" />
      <h1 class="text-h5">Akvárium sa nenašlo</h1>
      <p class="text-medium-emphasis">Akvárium s ID {{ id }} neexistuje.</p>
    </div>
  </div>
</template>
