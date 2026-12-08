<script setup>
defineProps({
  modelValue: { type: Boolean, required: true },
  title: { type: String, default: 'Potvrdiť' },
  text: { type: String, default: '' },
  confirmLabel: { type: String, default: 'Potvrdiť' },
})

const emit = defineEmits(['update:modelValue', 'confirm'])

function confirm() {
  emit('confirm')
  emit('update:modelValue', false)
}
</script>

<template>
  <v-dialog
    :model-value="modelValue"
    max-width="420"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <v-card :title="title" :text="text">
      <v-card-actions>
        <v-spacer />
        <v-btn @click="emit('update:modelValue', false)">Zrušiť</v-btn>
        <v-btn color="error" variant="flat" @click="confirm">{{ confirmLabel }}</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
