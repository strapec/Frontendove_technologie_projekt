<script setup>
// stocking: { percent, status }, warnings: [{ id, level, text }]
defineProps({
  stocking: { type: Object, required: true },
  warnings: { type: Array, required: true },
})
</script>

<template>
  <div>
    <div class="d-flex justify-space-between text-body-2 mb-1">
      <span>Obsadenie akvária</span>
      <span>{{ stocking.percent }} %</span>
    </div>
    <v-progress-linear
      :model-value="Math.min(stocking.percent, 100)"
      :color="stocking.status"
      height="12"
      rounded
    />
    <p class="text-caption text-medium-emphasis mt-1 mb-4">
      Odhad podľa dĺžky dospelých rýb (približne 1 cm ryby na 1,5 l vody). Počítajú sa len ryby.
    </p>

    <v-alert
      v-for="warning in warnings"
      :key="warning.id"
      :type="warning.level"
      variant="tonal"
      density="compact"
      class="mb-2"
    >
      {{ warning.text }}
    </v-alert>
    <v-alert v-if="warnings.length === 0" type="success" variant="tonal" density="compact">
      Nenašli sa žiadne problémy s kompatibilitou.
    </v-alert>
  </div>
</template>
