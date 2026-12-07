<script setup>
// Vlastný v-model na komponente: rodič pošle hodnotu cez prop,
// zmenu dostane späť cez emit 'update:<názov>'
defineProps({
  query: { type: String, default: '' },
  category: { type: String, default: null },
})

const emit = defineEmits(['update:query', 'update:category'])

const categoryOptions = [
  { value: 'all', title: 'Všetko' },
  { value: 'fish', title: 'Ryby' },
  { value: 'invertebrate', title: 'Bezstavovce' },
  { value: 'plant', title: 'Rastliny' },
]

function onQueryChange(value) {
  // pri vymazaní (clearable) príde null, v rodičovi chceme prázdny reťazec
  emit('update:query', value ?? '')
}

function onCategoryChange(value) {
  emit('update:category', value === 'all' ? null : value)
}
</script>

<template>
  <div class="d-flex flex-wrap align-center ga-4 mb-4">
    <v-text-field
      :model-value="query"
      label="Hľadať druh"
      prepend-inner-icon="mdi-magnify"
      density="comfortable"
      clearable
      hide-details
      style="min-width: 220px; max-width: 360px"
      @update:model-value="onQueryChange"
    />
    <v-btn-toggle
      :model-value="category ?? 'all'"
      color="primary"
      variant="outlined"
      density="comfortable"
      mandatory
      divided
      @update:model-value="onCategoryChange"
    >
      <v-btn v-for="option in categoryOptions" :key="option.value" :value="option.value">
        {{ option.title }}
      </v-btn>
    </v-btn-toggle>
  </div>
</template>
