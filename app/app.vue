<template>
  <NuxtRouteAnnouncer />

  <!-- Header -->
  <header
      class="p-4 bg-gray-100 flex justify-between items-center"
      v-if="auth.isAuthenticated"
  >
    <h1 class="text-xl font-bold">Task Manager</h1>
    <button
        @click="logout"
        class="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
    >
      Logout
    </button>
  </header>

  <!-- Main wrapper: full height, flex column -->
  <main class="min-h-screen flex flex-col">
    <NuxtPage class="flex-grow flex items-center justify-center" />
  </main>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth.store'
import { navigateTo } from '#app'

const auth = useAuthStore()
auth.initAuth()

const logout = () => {
  auth.logout()
  navigateTo('/login')
}
</script>


<!--<template>-->
<!--  <NuxtRouteAnnouncer />-->

<!--  &lt;!&ndash; Header (optional for login page) &ndash;&gt;-->
<!--  <header class="p-4 bg-gray-100 flex justify-between items-center">-->
<!--    <h1 class="text-xl font-bold">Task Manager</h1>-->
<!--    <button-->
<!--        v-if="auth.isAuthLoaded && auth.isAuthenticated"-->
<!--        @click="logout"-->
<!--        class="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"-->
<!--    >-->
<!--      Logout-->
<!--    </button>-->
<!--  </header>-->

<!--  &lt;!&ndash; Main wrapper &ndash;&gt;-->
<!--  <main class="min-h-[calc(100vh-64px)]">-->
<!--    &lt;!&ndash; Make sure page content stretches full height &ndash;&gt;-->
<!--    <NuxtPage />-->
<!--  </main>-->
<!--</template>-->

<!--<script setup lang="ts">-->
<!--import { useAuthStore } from '~/stores/auth.store'-->
<!--import { navigateTo } from '#app'-->

<!--const auth = useAuthStore()-->
<!--auth.initAuth()-->

<!--const logout = () => {-->
<!--  auth.logout()-->
<!--  navigateTo('/login')-->
<!--}-->
<!--</script>-->


<!--<template>-->
<!--  <NuxtRouteAnnouncer />-->
<!--  &lt;!&ndash; Header &ndash;&gt;-->
<!--  <header class="p-4 bg-gray-100 flex justify-between items-center">-->
<!--    <h1 class="text-xl font-bold">Task Manager</h1>-->
<!--    <button-->
<!--        v-if="auth.isAuthLoaded && auth.isAuthenticated"-->
<!--        @click="logout"-->
<!--        class="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"-->
<!--    >-->
<!--      Logout-->
<!--    </button>-->
<!--  </header>-->

<!--  &lt;!&ndash; Main Content Wrapper &ndash;&gt;-->
<!--  <main class="p-4 max-w-3xl mx-auto">-->
<!--    <template v-if="auth.isAuthLoaded">-->
<!--      <NuxtPage />-->
<!--    </template>-->
<!--    <div v-else class="text-center p-4">Loading...</div>-->
<!--  </main>-->
<!--</template>-->

<!--<script setup lang="ts">-->
<!--import { useAuthStore } from '~/stores/auth.store'-->
<!--import { navigateTo } from '#app'-->

<!--const auth = useAuthStore()-->
<!--auth.initAuth()-->

<!--const logout = () => {-->
<!--  auth.logout()-->
<!--  navigateTo('/login')-->
<!--}-->
<!--</script>-->






<!--<template>-->
<!--  <NuxtRouteAnnouncer />-->


<!--  <header style="padding:1rem; background:#f5f5f5; display:flex; justify-content:space-between;">-->
<!--    <h1>Task Manager</h1>-->
<!--    <button v-if="auth.isAuthenticated" @click="logout">Logout</button>-->
<!--  </header>-->

<!--  <main style="padding:1rem;">-->
<!--    &lt;!&ndash; Wait for auth to be loaded before rendering pages &ndash;&gt;-->
<!--    <template v-if="auth.isAuthLoaded">-->
<!--      <NuxtPage />-->
<!--    </template>-->
<!--    <div v-else>Loading...</div>-->
<!--  </main>-->
<!--</template>-->

<!--<script setup lang="ts">-->
<!--import { useAuthStore } from '~/stores/auth.store'-->
<!--import { navigateTo } from '#app'-->

<!--const auth = useAuthStore()-->

<!--const logout = async () => {-->
<!--  auth.logout()-->
<!--  await navigateTo('/login')-->
<!--}-->
<!--</script>-->










<!--<template>-->
<!--  <NuxtRouteAnnouncer />-->

<!--  <header style="padding: 1rem; display: flex; justify-content: space-between; align-items: center; background:#f5f5f5;">-->
<!--    <h1>Task Manager</h1>-->
<!--    <button v-if="auth.isAuthenticated" @click="logout">Logout</button>-->
<!--  </header>-->

<!--  <main style="padding: 1rem;">-->
<!--    <Login />-->
<!--  </main>-->
<!--</template>-->

<!--<script setup lang="ts">-->
<!--import { useAuthStore } from '../stores/auth.store'-->
<!--import Login from "~~/pages/login.vue";-->
<!--const auth = useAuthStore()-->

<!--const logout = async () => {-->
<!--  auth.logout()-->
<!--  await navigateTo('/login')-->
<!--}-->
<!--</script>-->

<!--<style scoped>-->
<!--button {-->
<!--  padding: 0.5rem 1rem;-->
<!--  background-color: #007bff;-->
<!--  border: none;-->
<!--  color: white;-->
<!--  border-radius: 4px;-->
<!--  cursor: pointer;-->
<!--}-->
<!--button:hover { background-color: #0056b3; }-->
<!--</style>-->

