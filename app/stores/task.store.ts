import { defineStore } from 'pinia'
import { useApi } from '~/composables/useApi'
import { ref, computed } from 'vue'

export type TaskStatus = 'Pending' | 'Completed'

export interface Task {
    id: number
    title: string
    description: string
    status: TaskStatus
}

export const useTaskStore = defineStore('task', () => {
    const tasks = ref<Task[]>([])
    const filter = ref<'all' | 'completed' | 'pending'>('all')
    const { request } = useApi()

    /* ================================
       Computed: Filtered Tasks
    ================================ */
    const filteredTasks = computed<Task[]>(() => {
        if (filter.value === 'completed') {
            return tasks.value.filter(t => t.status === 'Completed')
        }

        if (filter.value === 'pending') {
            return tasks.value.filter(t => t.status === 'Pending')
        }

        return tasks.value
    })

    /* ================================
       Fetch Tasks
    ================================ */
    const fetchTasks = async () => {
        const data: Task[] = await request('/tasks')

        // 🔥 Mutate array for reactivity
        tasks.value.splice(0, tasks.value.length, ...data)
    }

    /* ================================
       Add Task (default Pending)
    ================================ */
    const addTask = async (title: string, description: string) => {
        const newTask: Task = await request('/tasks', {
            method: 'POST',
            body: JSON.stringify({
                title,
                description,
                status: 'Pending'
            })
        })

        // 🔥 Always ensure status exists
        tasks.value.push({
            ...newTask,
            status: newTask.status ?? 'Pending'
        })
    }

    /* ================================
       Toggle Status
    ================================ */
    const toggleTask = async (id: number) => {
        const task = tasks.value.find(t => t.id === id)
        if (!task) return

        const newStatus: TaskStatus =
            task.status === 'Pending' ? 'Completed' : 'Pending'

        const updated: Task = await request(`/tasks/${id}`, {
            method: 'PATCH',
            body: JSON.stringify({ status: newStatus })
        })

        // 🔥 Reactive update
        task.status = updated.status
    }

    /* ================================
       Delete Task
    ================================ */
    const deleteTask = async (id: number) => {
        await request(`/tasks/${id}`, { method: 'DELETE' })

        const index = tasks.value.findIndex(t => t.id === id)
        if (index !== -1) tasks.value.splice(index, 1)
    }

    return {
        tasks,
        filter,
        filteredTasks,
        fetchTasks,
        addTask,
        toggleTask,
        deleteTask
    }
})


// import { defineStore } from 'pinia'
// import { useApi } from '~/composables/useApi'
// import { ref, computed } from 'vue'
//
// export const useTaskStore = defineStore('task', () => {
//     // Tasks now have a `status` field instead of `completed`
//     const tasks = ref<{ id: number; title: string; description: string; status: 'Pending' | 'Completed' }[]>([])
//     const filter = ref<'all' | 'completed' | 'pending'>('all')
//     const { request } = useApi()
//
//     // Computed filtered tasks
//     // const filteredTasks = computed(() => {
//     //     if (filter.value === 'completed') return tasks.value.filter(t => t.status === 'Completed')
//     //     if (filter.value === 'pending') return tasks.value.filter(t => t.status === 'Pending')
//     //     return tasks.value
//     // })
//     const filteredTasks = computed(() => {
//         switch (filter.value) {
//             case 'completed':
//                 return tasks.value.filter(t => t.status === 'Completed')
//             case 'pending':
//                 return tasks.value.filter(t => t.status === 'Pending')
//             default:
//                 return tasks.value
//         }
//     })
//
//     // Fetch tasks from backend
//     const fetchTasks = async () => {
//         const data = await request('/tasks')
//         tasks.value.splice(0, tasks.value.length, ...data) // reactive update
//     }
//
//     // Add new task (status defaults to Pending)
//     const addTask = async (title: string, description: string) => {
//         const newTask = await request('/tasks', {
//             method: 'POST',
//             body: JSON.stringify({ title, description, status: 'Pending' })
//         })
//         // ✅ Ensure status always exists in frontend state
//         tasks.value.push({
//             ...newTask,
//             status: 'Pending'
//         })
//     }
//
//     // Toggle task status
//     const toggleTask = async (id: number) => {
//         const task = tasks.value.find(t => t.id === id)
//         if (!task) return
//
//         const newStatus: 'Pending' | 'Completed' = task.status === 'Pending' ? 'Completed' : 'Pending'
//         const updated = await request(`/tasks/${id}`, {
//             method: 'PATCH',
//             body: JSON.stringify({ status: newStatus })
//         })
//
//         Object.assign(task, updated) // reactive update
//     }
//
//     // Delete task
//     const deleteTask = async (id: number) => {
//         await request(`/tasks/${id}`, { method: 'DELETE' })
//         const index = tasks.value.findIndex(t => t.id === id)
//         if (index !== -1) tasks.value.splice(index, 1) // reactive removal
//     }
//
//     return { tasks, filter, filteredTasks, fetchTasks, addTask, toggleTask, deleteTask }
// })
