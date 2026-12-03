import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { MaintenanceTask } from '@/types'
import { nextId } from '@/utils/id'
import { addDays, todayIso } from '@/utils/date'

export const useTaskStore = defineStore('task', () => {
  const tasks = ref<MaintenanceTask[]>([
    {
      id: 1,
      aquariumId: 1,
      title: 'Výmena 30 % vody',
      type: 'water-change',
      dueDate: addDays(todayIso(), -2),
      repeatEveryDays: 7,
      done: false,
      completedAt: null,
    },
    {
      id: 2,
      aquariumId: 1,
      title: 'Čistenie filtra',
      type: 'filter-cleaning',
      dueDate: addDays(todayIso(), 5),
      repeatEveryDays: 30,
      done: false,
      completedAt: null,
    },
  ])

  // computed: prepočíta sa automaticky, keď sa zmení pole tasks
  const openTasks = computed(() => tasks.value.filter((t) => !t.done))

  const overdueTasks = computed(() => openTasks.value.filter((t) => t.dueDate < todayIso()))

  function getByAquarium(aquariumId: number): MaintenanceTask[] {
    return tasks.value
      .filter((t) => t.aquariumId === aquariumId)
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
  }

  function addTask(data: Omit<MaintenanceTask, 'id' | 'done' | 'completedAt'>) {
    tasks.value.push({ id: nextId(tasks.value), done: false, completedAt: null, ...data })
  }

  /** Pri dokončení opakujúcej sa úlohy vytvorí automaticky ďalšiu. */
  function setDone(id: number, done: boolean) {
    const task = tasks.value.find((t) => t.id === id)
    if (!task || task.done === done) return

    task.done = done
    task.completedAt = done ? todayIso() : null

    if (done && task.repeatEveryDays) {
      addTask({
        aquariumId: task.aquariumId,
        title: task.title,
        type: task.type,
        dueDate: addDays(todayIso(), task.repeatEveryDays),
        repeatEveryDays: task.repeatEveryDays,
      })
    }
  }

  function removeTask(id: number) {
    const index = tasks.value.findIndex((t) => t.id === id)
    if (index !== -1) tasks.value.splice(index, 1)
  }

  function removeByAquarium(aquariumId: number) {
    tasks.value = tasks.value.filter((t) => t.aquariumId !== aquariumId)
  }

  return {
    tasks,
    openTasks,
    overdueTasks,
    getByAquarium,
    addTask,
    setDone,
    removeTask,
    removeByAquarium,
  }
})