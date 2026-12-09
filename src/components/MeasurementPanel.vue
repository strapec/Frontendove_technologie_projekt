<script setup>
import { computed, ref } from 'vue'
import { useMeasurementStore } from '@/stores/measurement'
import { getParameterStatus, parameters } from '@/utils/parameters'
import MeasurementForm from '@/components/MeasurementForm.vue'
import WaterParameterGauge from '@/components/WaterParameterGauge.vue'

const props = defineProps({
  aquariumId: { type: Number, required: true },
})

const measurementStore = useMeasurementStore()

const showDialog = ref(false)
// Zmena kľúča vytvorí formulár odznova (vyčistené polia)
const formKey = ref(0)

const measurements = computed(() => measurementStore.getByAquarium(props.aquariumId))
const latest = computed(() => measurements.value[measurements.value.length - 1] ?? null)

// Najnovšie hodnoty s farbou podľa stavu
const gauges = computed(() => {
  if (!latest.value) return []
  return parameters.map((p) => ({
    ...p,
    value: latest.value[p.key],
    status: getParameterStatus(p.key, latest.value[p.key]),
  }))
})

// Priemer každého parametra zo všetkých meraní
const averages = computed(() =>
  parameters.map((p) => {
    const sum = measurements.value.reduce((total, m) => total + m[p.key], 0)
    return { ...p, value: Math.round((sum / measurements.value.length) * 100) / 100 }
  }),
)

// Tabuľka: najnovšie merania navrchu
const tableRows = computed(() => [...measurements.value].reverse())

function openDialog() {
  formKey.value++
  showDialog.value = true
}

function addMeasurement(data) {
  measurementStore.addMeasurement({ aquariumId: props.aquariumId, ...data })
  showDialog.value = false
}
</script>

<template>
  <div>
    <div class="d-flex justify-end mb-4">
      <v-btn color="primary" prepend-icon="mdi-plus" @click="openDialog">Pridať meranie</v-btn>
    </div>

    <div v-if="latest">
      <h3 class="text-subtitle-1 mb-2">Posledné meranie ({{ latest.measuredAt }})</h3>
      <v-row class="mb-4">
        <v-col v-for="gauge in gauges" :key="gauge.key" cols="6" sm="4" md="2">
          <WaterParameterGauge
            :label="gauge.label"
            :value="gauge.value"
            :unit="gauge.unit"
            :status="gauge.status"
          />
        </v-col>
      </v-row>

      <h3 class="text-subtitle-1 mb-2">Priemerné hodnoty</h3>
      <v-card class="pa-4 mb-4">
        <v-chip v-for="average in averages" :key="average.key" size="small" class="mr-1 mb-1">
          {{ average.label }}: {{ average.value }} {{ average.unit }}
        </v-chip>
      </v-card>

      <h3 class="text-subtitle-1 mb-2">História meraní</h3>
      <v-card>
        <div style="overflow-x: auto">
          <v-table density="comfortable">
            <thead>
              <tr>
                <th class="text-left">Dátum</th>
                <th v-for="p in parameters" :key="p.key" class="text-left">
                  {{ p.label }}
                </th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in tableRows" :key="row.id">
                <td>{{ row.measuredAt }}</td>
                <td v-for="p in parameters" :key="p.key">{{ row[p.key] }}</td>
                <td class="text-right">
                  <v-btn
                    icon="mdi-delete-outline"
                    size="small"
                    variant="text"
                    color="error"
                    aria-label="Odstrániť meranie"
                    @click="measurementStore.removeMeasurement(row.id)"
                  />
                </td>
              </tr>
            </tbody>
          </v-table>
        </div>
      </v-card>
    </div>
    <p v-else class="text-medium-emphasis">Zatiaľ nebolo zapísané žiadne meranie.</p>

    <v-dialog v-model="showDialog" max-width="500">
      <MeasurementForm :key="formKey" @submit="addMeasurement" @cancel="showDialog = false" />
    </v-dialog>
  </div>
</template>