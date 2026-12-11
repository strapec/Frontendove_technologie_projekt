import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { nextId } from '@/utils/id'
import { loadFromStorage, saveToStorage } from '@/utils/storage'
import { addDays, todayIso } from '@/utils/date'

// Úloha: { id, aquariumId, title, type, dueDate, repeatEveryDays (číslo alebo null),
//          done, completedAt (dátum alebo null) }
export const useTaskStore = defineStore('task', () => {
  // Predvolené (ukážkové) dáta sa použijú len vtedy, ak v localStorage ešte nič nie je
  const tasks = ref(
    loadFromStorage('tasks', [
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
    ]),
  )

  // Každá zmena (aj vnútri objektov) sa uloží do localStorage
  watch(tasks, (value) => saveToStorage('tasks', value), { deep: true })

  // computed: prepočíta sa automaticky, keď sa zmení pole tasks
  const openTasks = computed(() => tasks.value.filter((t) => !t.done))

  const overdueTasks = computed(() => openTasks.value.filter((t) => t.dueDate < todayIso()))

  function getByAquarium(aquariumId) {
    return tasks.value
      .filter((t) => t.aquariumId === aquariumId)
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
  }

  function addTask(data) {
    tasks.value.push({ id: nextId(tasks.value), done: false, completedAt: null, ...data })
  }

  // Pri dokončení opakujúcej sa úlohy vytvorí automaticky ďalšiu
  function setDone(id, done) {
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

  function removeTask(id) {
    const index = tasks.value.findIndex((t) => t.id === id)
    if (index !== -1) tasks.value.splice(index, 1)
  }

  function removeByAquarium(aquariumId) {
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
