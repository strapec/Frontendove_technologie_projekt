<script setup>
import { ref, watch } from 'vue'
import BaseInput from '@/components/BaseInput.vue'
import { useSpeciesStore } from '@/stores/species'

const MAX_COUNT = 500

const emit = defineEmits(['submit', 'cancel'])

const speciesStore = useSpeciesStore()

const speciesId = ref(null)
const count = ref(1)
const errors = ref({ speciesId: '', count: '' })

// watch: počet jedincov sa nesmie dostať mimo povolený rozsah
watch(count, (value) => {
  if (Number(value) > MAX_COUNT) count.value = MAX_COUNT
  if (Number(value) < 0) count.value = 0
})

function validate() {
  const amount = Number(count.value)

  errors.value.speciesId = speciesId.value === null ? 'Vyber druh.' : ''
  errors.value.count =
    !Number.isInteger(amount) || amount < 1
      ? `Počet musí byť celé číslo od 1 do ${MAX_COUNT}.`
      : ''

  return Object.values(errors.value).every((message) => message === '')
}

function onSubmit() {
  if (!validate()) return
  emit('submit', { speciesId: speciesId.value, count: Number(count.value) })
}
</script>

<template>
  <form @submit.prevent="onSubmit">
    <v-card title="Pridať obyvateľa">
      <v-card-text>
        <v-autocomplete
          v-model="speciesId"
          :items="speciesStore.species"
          item-title="name"
          item-value="id"
          label="Druh"
          density="comfortable"
          :error-messages="errors.speciesId ? [errors.speciesId] : []"
        />
        <BaseInput v-model="count" label="Počet kusov" type="number" :error="errors.count" />
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn @click="emit('cancel')">Zrušiť</v-btn>
        <v-btn type="submit" color="primary" variant="flat">Pridať</v-btn>
      </v-card-actions>
    </v-card>
  </form>
</template>
