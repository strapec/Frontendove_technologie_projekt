<script setup>
import { ref, watch } from 'vue'
import BaseInput from '@/components/BaseInput.vue'
import { useAquariumStore } from '@/stores/aquarium'
import { taskTypeLabels } from '@/utils/labels'
import { todayIso } from '@/utils/date'

const MAX_REPEAT_DAYS = 365

const props = defineProps({
  // Ak je zadané, úloha patrí do tohto akvária, inak si ho používateľ vyberie
  aquariumId: { type: Number, default: null },
})

const emit = defineEmits(['submit', 'cancel'])

const aquariumStore = useAquariumStore()

const typeItems = Object.entries(taskTypeLabels).map(([value, title]) => ({ value, title }))

const aquariumChoice = ref(props.aquariumId ?? aquariumStore.aquariums[0]?.id ?? null)
const type = ref('water-change')
const title = ref(taskTypeLabels['water-change'])
const dueDate = ref(todayIso())
const repeatEveryDays = ref('')
const errors = ref({ aquariumChoice: '', title: '', dueDate: '', repeatEveryDays: '' })

// watch: po zmene typu predvyplníme názov, ak ho používateľ ešte nepísal vlastný
watch(type, (newType) => {
  const isDefaultTitle = title.value === '' || Object.values(taskTypeLabels).includes(title.value)
  if (isDefaultTitle) title.value = taskTypeLabels[newType]
})

// watch: opakovanie sa nesmie dostať mimo povolený rozsah
watch(repeatEveryDays, (value) => {
  if (value === '') return
  if (Number(value) > MAX_REPEAT_DAYS) repeatEveryDays.value = MAX_REPEAT_DAYS
  if (Number(value) < 0) repeatEveryDays.value = 0
})

function validate() {
  const repeat = Number(repeatEveryDays.value)

  errors.value.aquariumChoice = aquariumChoice.value === null ? 'Vyber akvárium.' : ''
  errors.value.title = title.value.trim().length < 3 ? 'Názov musí mať aspoň 3 znaky.' : ''
  errors.value.dueDate = dueDate.value === '' ? 'Zadaj termín.' : ''
  errors.value.repeatEveryDays =
    repeatEveryDays.value !== '' && (!Number.isInteger(repeat) || repeat < 1)
      ? `Opakovanie musí byť celé číslo od 1 do ${MAX_REPEAT_DAYS} dní, alebo nechaj prázdne.`
      : ''

  return Object.values(errors.value).every((message) => message === '')
}

function onSubmit() {
  if (!validate()) return
  emit('submit', {
    aquariumId: aquariumChoice.value,
    title: title.value.trim(),
    type: type.value,
    dueDate: dueDate.value,
    repeatEveryDays: repeatEveryDays.value === '' ? null : Number(repeatEveryDays.value),
  })
}
</script>

<template>
  <form @submit.prevent="onSubmit">
    <v-card title="Nová úloha">
      <v-card-text>
        <v-select
          v-if="aquariumId === null"
          v-model="aquariumChoice"
          :items="aquariumStore.aquariums"
          item-title="name"
          item-value="id"
          label="Akvárium"
          density="comfortable"
          :error-messages="errors.aquariumChoice ? [errors.aquariumChoice] : []"
        />
        <v-select v-model="type" :items="typeItems" label="Typ úlohy" density="comfortable" />
        <BaseInput v-model="title" label="Názov úlohy" :error="errors.title" />
        <BaseInput v-model="dueDate" label="Termín" type="date" :error="errors.dueDate" />
        <BaseInput
          v-model="repeatEveryDays"
          label="Opakovať každých (dní, nepovinné)"
          type="number"
          :error="errors.repeatEveryDays"
        />
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn @click="emit('cancel')">Zrušiť</v-btn>
        <v-btn type="submit" color="primary" variant="flat">Pridať</v-btn>
      </v-card-actions>
    </v-card>
  </form>
</template>
