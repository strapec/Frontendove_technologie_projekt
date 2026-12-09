<script setup>
import { ref, watch } from 'vue'
import BaseInput from '@/components/BaseInput.vue'
import { parameters } from '@/utils/parameters'
import { todayIso } from '@/utils/date'

const emit = defineEmits(['submit', 'cancel'])

const today = todayIso()
const measuredAt = ref(today)
const values = ref(Object.fromEntries(parameters.map((p) => [p.key, ''])))
const errors = ref(
  Object.fromEntries([['measuredAt', ''], ...parameters.map((p) => [p.key, ''])]),
)

// watch: hodnota sa nesmie dostať mimo povolený rozsah (napr. pH len od 0 do 14)
watch(
  values,
  (current) => {
    for (const p of parameters) {
      const value = current[p.key]
      if (value === '') continue
      if (Number(value) > p.limit) values.value[p.key] = p.limit
      if (Number(value) < 0) values.value[p.key] = 0
    }
  },
  { deep: true },
)

function validate() {
  errors.value.measuredAt =
    measuredAt.value === '' || measuredAt.value > today
      ? 'Zadaj dátum, ktorý nie je v budúcnosti.'
      : ''

  for (const p of parameters) {
    const raw = values.value[p.key]
    const isValid = raw !== '' && Number.isFinite(Number(raw))
    errors.value[p.key] = isValid ? '' : `Zadaj číslo od 0 do ${p.limit}.`
  }

  return Object.values(errors.value).every((message) => message === '')
}

function onSubmit() {
  if (!validate()) return
  const data = { measuredAt: measuredAt.value }
  for (const p of parameters) data[p.key] = Number(values.value[p.key])
  emit('submit', data)
}
</script>

<template>
  <form novalidate @submit.prevent="onSubmit">
    <v-card title="Nové meranie vody">
      <v-card-text>
        <BaseInput
          v-model="measuredAt"
          label="Dátum merania"
          type="date"
          :max="today"
          :error="errors.measuredAt"
        />
        <BaseInput
          v-for="p in parameters"
          :key="p.key"
          v-model="values[p.key]"
          :label="p.unit ? `${p.label} (${p.unit})` : p.label"
          type="number"
          step="any"
          :error="errors[p.key]"
        />
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn @click="emit('cancel')">Zrušiť</v-btn>
        <v-btn type="submit" color="primary" variant="flat">Uložiť</v-btn>
      </v-card-actions>
    </v-card>
  </form>
</template>
