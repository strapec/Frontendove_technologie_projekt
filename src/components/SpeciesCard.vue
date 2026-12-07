<script setup>
import { categoryIcons, temperamentLabels } from '@/utils/labels'

// Props bez uloženia do premennej: používame ich iba v <template>
defineProps({
  species: { type: Object, required: true },
  selected: { type: Boolean, default: false },
})
</script>

<template>
  <v-card
    :to="{ name: 'species-detail', params: { slug: species.slug } }"
    :color="selected ? 'primary' : undefined"
    :variant="selected ? 'tonal' : 'elevated'"
    height="100%"
  >
    <v-card-item :prepend-icon="categoryIcons[species.category]">
      <v-card-title>{{ species.name }}</v-card-title>
      <v-card-subtitle class="font-italic">{{ species.latinName }}</v-card-subtitle>
    </v-card-item>
    <v-card-text>
      <v-chip size="small" class="mr-1 mb-1">{{ temperamentLabels[species.temperament] }}</v-chip>
      <v-chip size="small" class="mr-1 mb-1">{{ species.minTemp }}–{{ species.maxTemp }} °C</v-chip>
      <v-chip size="small" class="mr-1 mb-1">pH {{ species.minPh }}–{{ species.maxPh }}</v-chip>
    </v-card-text>
  </v-card>
</template>
