<script setup>
import { aquariumTypeLabels } from '@/utils/labels'

defineProps({
  aquarium: { type: Object, required: true },
  inhabitantCount: { type: Number, default: 0 },
})

const emit = defineEmits(['delete'])
</script>

<template>
  <v-card height="100%" class="d-flex flex-column">
    <v-card-item prepend-icon="mdi-fish">
      <v-card-title>{{ aquarium.name }}</v-card-title>
      <v-card-subtitle>
        {{ aquarium.volumeLiters }} l · {{ aquariumTypeLabels[aquarium.type] }}
      </v-card-subtitle>
    </v-card-item>
    <v-card-text>
      <v-chip size="small">Obyvatelia: {{ inhabitantCount }}</v-chip>
      <p class="text-caption text-medium-emphasis mt-2">Založené {{ aquarium.setupDate }}</p>
    </v-card-text>
    <v-spacer />
    <v-card-actions>
      <v-btn color="primary" :to="{ name: 'aquarium-detail', params: { id: aquarium.id } }">
        Otvoriť
      </v-btn>
      <v-spacer />
      <v-btn
        icon="mdi-delete-outline"
        color="error"
        variant="text"
        aria-label="Zmazať akvárium"
        @click="emit('delete', aquarium)"
      />
    </v-card-actions>
  </v-card>
</template>
