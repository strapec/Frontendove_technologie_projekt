<script setup>
// Obal nad v-text-field s vlastným v-model a zobrazením chybovej hlásky.
// Ostatné atribúty (type, max, ...) sa automaticky odovzdajú do v-text-field.
defineProps({
  modelValue: { type: [String, Number], default: '' },
  label: { type: String, required: true },
  error: { type: String, default: '' },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <v-text-field
    :model-value="modelValue"
    :label="label"
    :error-messages="error ? [error] : []"
    density="comfortable"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
