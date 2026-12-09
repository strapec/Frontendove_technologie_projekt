<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  value: { type: Number, required: true },
  unit: { type: String, default: '' },
  // Farba podľa stavu: 'success' | 'warning' | 'error'
  status: { type: String, default: 'success' },
})

const statusTexts = {
  success: 'V norme',
  warning: 'Na hranici',
  error: 'Mimo normy',
}

const statusText = computed(() => statusTexts[props.status] ?? '')
</script>

<template>
  <v-card :color="status" variant="tonal" class="pa-3 text-center" height="100%">
    <div class="text-caption">{{ label }}</div>
    <div class="text-h5">
      {{ value }}
      <span v-if="unit" class="text-body-2">{{ unit }}</span>
    </div>
    <div class="text-caption">{{ statusText }}</div>
  </v-card>
</template>
