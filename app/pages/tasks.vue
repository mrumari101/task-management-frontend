<template>
  <div class="max-w-5xl mx-auto w-full p-6">
    <div v-if="auth.isAuthLoaded && auth.isAuthenticated" class="bg-white p-6 rounded shadow mb-6">

      <!-- Add Task -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
        <input v-model="newTitle" placeholder="Task Title" class="w-full border p-2 rounded" />
        <input v-model="newDescription" placeholder="Description" class="w-full border p-2 rounded" />
        <button @click="addNewTask" class="bg-green-600 text-white px-4 py-2 rounded">
          Add Task
        </button>
      </div>

      <!-- Filters -->
      <div class="flex gap-3 mb-4 justify-center">
        <button @click="filter = 'all'" :class="filter === 'all' ? activeClass : inactiveClass">All</button>
        <button @click="filter = 'completed'" :class="filter === 'completed' ? activeClass : inactiveClass">Completed</button>
        <button @click="filter = 'pending'" :class="filter === 'pending' ? activeClass : inactiveClass">Pending</button>
      </div>

      <!-- Table -->
      <table class="min-w-full border">
        <thead class="bg-gray-100">
        <tr>
          <th class="border px-4 py-2">Title</th>
          <th class="border px-4 py-2">Description</th>
          <th class="border px-4 py-2 text-center">Status</th>
          <th class="border px-4 py-2 text-center">Actions</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="task in filteredTasks" :key="task.id">
          <td class="border px-4 py-2">{{ task.title }}</td>
          <td class="border px-4 py-2">{{ task.description }}</td>

          <!-- Toggle -->
          <td class="border px-4 py-2 text-center">
            <label class="inline-flex items-center cursor-pointer">
              <input
                  type="checkbox"
                  class="sr-only peer"
                  :checked="task.status === 'Completed'"
                  @change="toggle(task.id)"
              />
              <div
                  class="w-12 h-6 bg-gray-300 rounded-full peer-checked:bg-green-500
                         after:content-[''] after:absolute after:h-5 after:w-5 after:bg-white
                         after:rounded-full after:top-0.5 after:left-0.5
                         peer-checked:after:translate-x-6 after:transition-all relative"
              ></div>
              <span class="ml-3 text-sm">{{ task.status }}</span>
            </label>
          </td>

          <td class="border px-4 py-2 text-center">
            <button @click="remove(task.id)" class="text-red-600">Delete</button>
          </td>
        </tr>
        </tbody>
      </table>

      <p v-if="filteredTasks.length === 0" class="text-center mt-4 text-gray-500">
        No tasks found.
      </p>
    </div>

    <div v-else class="text-center p-6 text-gray-500">
      Loading tasks...
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import { storeToRefs } from 'pinia'
import { useTaskStore } from '~/stores/task.store'
import { useAuthStore } from '~/stores/auth.store'
import { definePageMeta } from '#imports'

definePageMeta({ middleware: 'auth' })

const taskStore = useTaskStore()
const auth = useAuthStore()
auth.initAuth()

// ✅ Correct reactive refs
const { filteredTasks, filter } = storeToRefs(taskStore)

// ✅ Actions stay directly from store
const { fetchTasks, addTask, toggleTask, deleteTask } = taskStore

watchEffect(() => {
  if (auth.isAuthLoaded && auth.isAuthenticated) {
    fetchTasks()
  }
})

const newTitle = ref('')
const newDescription = ref('')

const addNewTask = async () => {
  if (!newTitle.value.trim()) return
  await addTask(newTitle.value, newDescription.value)
  newTitle.value = ''
  newDescription.value = ''
}

const toggle = (id: number) => toggleTask(id)
const remove = (id: number) => deleteTask(id)

const activeClass = 'bg-blue-600 text-white px-3 py-1 rounded'
const inactiveClass = 'bg-gray-200 px-3 py-1 rounded'
</script>



<!--<template>-->
<!--  <div class="max-w-5xl mx-auto w-full p-6">-->

<!--    <div v-if="auth.isAuthLoaded && auth.isAuthenticated" class="bg-white p-6 rounded shadow mb-6">-->

<!--      &lt;!&ndash; Add Task Form &ndash;&gt;-->
<!--      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">-->
<!--        <input-->
<!--            v-model="newTitle"-->
<!--            placeholder="Task Title"-->
<!--            class="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400"-->
<!--        />-->
<!--        <input-->
<!--            v-model="newDescription"-->
<!--            placeholder="Description"-->
<!--            class="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400"-->
<!--        />-->
<!--        <button-->
<!--            @click="addNewTask"-->
<!--            class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"-->
<!--        >-->
<!--          Add Task-->
<!--        </button>-->
<!--      </div>-->

<!--      &lt;!&ndash; Filters &ndash;&gt;-->
<!--      &lt;!&ndash; Filters &ndash;&gt;-->
<!--      <div class="flex gap-3 mb-4 justify-center">-->
<!--        <button @click="taskStore.filter = 'all'" :class="taskStore.filter === 'all' ? activeClass : inactiveClass">All</button>-->
<!--        <button @click="taskStore.filter = 'completed'" :class="taskStore.filter === 'completed' ? activeClass : inactiveClass">Completed</button>-->
<!--        <button @click="taskStore.filter = 'pending'" :class="taskStore.filter === 'pending' ? activeClass : inactiveClass">Pending</button>-->
<!--      </div>-->

<!--      &lt;!&ndash; Tasks Table &ndash;&gt;-->
<!--      <div class="overflow-x-auto">-->
<!--        <table class="min-w-full border rounded">-->
<!--          <thead class="bg-gray-100">-->
<!--          <tr>-->
<!--            <th class="px-4 py-2 text-left border">Title</th>-->
<!--            <th class="px-4 py-2 text-left border">Description</th>-->
<!--            <th class="px-4 py-2 text-center border">Status</th>-->
<!--            <th class="px-4 py-2 text-center border">Actions</th>-->
<!--          </tr>-->
<!--          </thead>-->
<!--          <tbody>-->
<!--          <tr v-for="task in filteredTasks" :key="task.id" class="hover:bg-gray-50">-->
<!--            <td class="px-4 py-2 border">{{ task.title }}</td>-->
<!--            <td class="px-4 py-2 border">{{ task.description }}</td>-->

<!--            &lt;!&ndash; Toggle Status &ndash;&gt;-->
<!--            <td class="px-4 py-2 border text-center">-->
<!--              <label class="inline-flex items-center cursor-pointer">-->
<!--                <input-->
<!--                    type="checkbox"-->
<!--                    class="sr-only peer"-->
<!--                    :checked="task.status === 'Completed'"-->
<!--                    @change="toggle(task.id)"-->
<!--                />-->
<!--                <div-->
<!--                    class="relative w-12 h-6 bg-gray-300 rounded-full peer-checked:bg-green-500-->
<!--                           after:content-[''] after:absolute after:top-0.5 after:left-0.5-->
<!--                           after:bg-white after:w-5 after:h-5 after:rounded-full after:transition-all-->
<!--                           peer-checked:after:translate-x-6"-->
<!--                ></div>-->
<!--                <span class="select-none ml-3 text-sm font-medium">{{ task.status }}</span>-->
<!--              </label>-->
<!--            </td>-->

<!--            &lt;!&ndash; Delete &ndash;&gt;-->
<!--            <td class="px-4 py-2 border text-center">-->
<!--              <button @click="remove(task.id)" class="text-red-600 hover:text-red-800">Delete</button>-->
<!--            </td>-->
<!--          </tr>-->
<!--          </tbody>-->
<!--        </table>-->

<!--        <div v-if="filteredTasks.length === 0" class="text-center text-gray-500 mt-4">-->
<!--          No tasks found.-->
<!--        </div>-->
<!--      </div>-->
<!--    </div>-->

<!--    &lt;!&ndash; Loading state &ndash;&gt;-->
<!--    <div v-else class="text-center p-6 text-gray-500 text-lg">-->
<!--      Loading tasks...-->
<!--    </div>-->
<!--  </div>-->
<!--</template>-->

<!--<script setup lang="ts">-->
<!--import { ref, watchEffect } from 'vue'-->
<!--import { useTaskStore } from '~/stores/task.store'-->
<!--import { useAuthStore } from '~/stores/auth.store'-->
<!--import { definePageMeta } from '#imports'-->

<!--definePageMeta({ middleware: 'auth' })-->

<!--const taskStore = useTaskStore()-->
<!--const auth = useAuthStore()-->
<!--auth.initAuth()-->

<!--// Destructure store properties-->
<!--const { filteredTasks, filter, fetchTasks, addTask, toggleTask, deleteTask } = taskStore-->

<!--// Fetch tasks once auth is ready-->
<!--watchEffect(() => {-->
<!--  if (auth.isAuthLoaded && auth.isAuthenticated) fetchTasks()-->
<!--})-->

<!--const newTitle = ref('')-->
<!--const newDescription = ref('')-->

<!--// Add new task-->
<!--const addNewTask = async () => {-->
<!--  if (!newTitle.value.trim()) return-->
<!--  await addTask(newTitle.value, newDescription.value)-->
<!--  newTitle.value = ''-->
<!--  newDescription.value = ''-->
<!--}-->

<!--// Toggle status Pending <-> Completed-->
<!--const toggle = (id: number) => toggleTask(id)-->

<!--// Delete task-->
<!--const remove = (id: number) => deleteTask(id)-->

<!--// Tailwind classes for filter buttons-->
<!--const activeClass = 'bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700'-->
<!--const inactiveClass = 'bg-gray-200 px-3 py-1 rounded hover:bg-gray-300'-->
<!--</script>-->

