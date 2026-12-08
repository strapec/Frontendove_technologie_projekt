<script setup>
import { categoryIcons } from '@/utils/labels'

// row: { id, count, species } (species môže byť undefined, ak druh už neexistuje)
defineProps({
  row: { type: Object, required: true },
})

const emit = defineEmits(['update-count', 'remove'])
</script>

<template>
  <v-list-item
    :prepend-icon="row.species ? categoryIcons[row.species.category] : 'mdi-help-circle'"
    :title="row.species?.name ?? 'Neznámy druh'"
    :subtitle="row.species?.latinName"
  >
    <template #append>
      <v-btn
        icon="mdi-minus"
        size="small"
        variant="text"
        :disabled="row.count <= 1"
        aria-label="Znížiť počet"
        @click="emit('update-count', row.id, row.count - 1)"
      />
      <span class="mx-2">{{ row.count }}</span>
      <v-btn
        icon="mdi-plus"
        size="small"
        variant="text"
        aria-label="Zvýšiť počet"
        @click="emit('update-count', row.id, row.count + 1)"
      />
      <v-btn
        icon="mdi-delete-outline"
        size="small"
        variant="text"
        color="error"
        aria-label="Odstrániť obyvateľa"
        @click="emit('remove', row.id)"
      />
    </template>
  </v-list-item>
</template>
