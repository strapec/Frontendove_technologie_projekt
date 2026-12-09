<script setup>
import { computed } from 'vue'
import { taskTypeLabels } from '@/utils/labels'
import { todayIso } from '@/utils/date'

const props = defineProps({
  task: { type: Object, required: true },
  // Názov akvária (zobrazí sa v zozname úloh pre viac akvárií)
  aquariumName: { type: String, default: '' },
})

const emit = defineEmits(['toggle', 'remove'])

const isOverdue = computed(() => !props.task.done && props.task.dueDate < todayIso())

const subtitle = computed(() =>
  [taskTypeLabels[props.task.type], props.aquariumName, `termín ${props.task.dueDate}`]
    .filter((part) => part !== '')
    .join(' · '),
)
</script>

<template>
  <v-list-item
    :title="task.title"
    :subtitle="subtitle"
    :class="{ 'task-done': task.done }"
  >
    <template #prepend>
      <v-checkbox-btn
        :model-value="task.done"
        :aria-label="`Označiť úlohu ${task.title} ako splnenú`"
        @update:model-value="emit('toggle', task.id, $event)"
      />
    </template>
    <template #append>
      <v-chip v-if="isOverdue" color="error" size="small" class="mr-2">Po termíne</v-chip>
      <v-chip v-else-if="task.repeatEveryDays" size="small" class="mr-2" prepend-icon="mdi-repeat">
        {{ task.repeatEveryDays }} d
      </v-chip>
      <v-btn
        icon="mdi-delete-outline"
        size="small"
        variant="text"
        color="error"
        aria-label="Odstrániť úlohu"
        @click="emit('remove', task.id)"
      />
    </template>
  </v-list-item>
</template>

<style scoped>
.task-done :deep(.v-list-item-title) {
  text-decoration: line-through;
  opacity: 0.6;
}
</style>
