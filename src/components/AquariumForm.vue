<script setup>
import { ref, watch } from 'vue'
import BaseInput from '@/components/BaseInput.vue'
import { aquariumTypeLabels } from '@/utils/labels'
import { todayIso } from '@/utils/date'

const MAX_VOLUME = 5000

const props = defineProps({
  // Ak je akvárium zadané, formulár ho upravuje, inak vytvára nové
  aquarium: { type: Object, default: null },
})

const emit = defineEmits(['submit', 'cancel'])

const today = todayIso()
const typeItems = Object.entries(aquariumTypeLabels).map(([value, title]) => ({ value, title }))

const name = ref(props.aquarium?.name ?? '')
const volumeLiters = ref(props.aquarium?.volumeLiters ?? 100)
const type = ref(props.aquarium?.type ?? 'community')
const setupDate = ref(props.aquarium?.setupDate ?? today)
const note = ref(props.aquarium?.note ?? '')

const errors = ref({ name: '', volumeLiters: '', setupDate: '' })

// watch: objem sa nesmie dostať mimo povolený rozsah (rovnaký princíp ako v 6. týždni)
watch(volumeLiters, (value) => {
  if (Number(value) > MAX_VOLUME) volumeLiters.value = MAX_VOLUME
  if (Number(value) < 0) volumeLiters.value = 0
})

function validate() {
  const volume = Number(volumeLiters.value)

  errors.value.name = name.value.trim().length < 3 ? 'Názov musí mať aspoň 3 znaky.' : ''
  errors.value.volumeLiters =
    !Number.isInteger(volume) || volume < 5
      ? `Objem musí byť celé číslo od 5 do ${MAX_VOLUME} litrov.`
      : ''
  errors.value.setupDate =
    setupDate.value === '' || setupDate.value > today
      ? 'Zadaj dátum, ktorý nie je v budúcnosti.'
      : ''

  return Object.values(errors.value).every((message) => message === '')
}

function onSubmit() {
  if (!validate()) return
  emit('submit', {
    name: name.value.trim(),
    volumeLiters: Number(volumeLiters.value),
    type: type.value,
    setupDate: setupDate.value,
    note: note.value.trim(),
  })
}
</script>

<template>
  <form @submit.prevent="onSubmit">
    <v-card :title="aquarium ? 'Upraviť akvárium' : 'Nové akvárium'">
      <v-card-text>
        <BaseInput v-model="name" label="Názov" :error="errors.name" />
        <BaseInput
          v-model="volumeLiters"
          label="Objem (litre)"
          type="number"
          :error="errors.volumeLiters"
        />
        <v-select v-model="type" :items="typeItems" label="Typ akvária" density="comfortable" />
        <BaseInput
          v-model="setupDate"
          label="Dátum založenia"
          type="date"
          :max="today"
          :error="errors.setupDate"
        />
        <v-textarea v-model="note" label="Poznámka" rows="2" auto-grow density="comfortable" />
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn @click="emit('cancel')">Zrušiť</v-btn>
        <v-btn type="submit" color="primary" variant="flat">Uložiť</v-btn>
      </v-card-actions>
    </v-card>
  </form>
</template>
