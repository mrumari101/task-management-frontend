<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white p-6 rounded shadow w-full max-w-sm">
      <h2 class="text-2xl font-bold mb-6 text-center">Login</h2>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <input
            v-model="email"
            type="email"
            placeholder="Email"
            class="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
            v-model="password"
            type="password"
            placeholder="Password"
            class="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
            :disabled="loading"
            class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {{ loading ? 'Logging in...' : 'Login' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { navigateTo } from '#app'
import { useApi } from '~/composables/useApi'
import { useAuthStore } from '~/stores/auth.store'
import {definePageMeta} from "#imports";

definePageMeta({ middleware: 'auth' })

const auth = useAuthStore()
const { request } = useApi()

const email = ref('')
const password = ref('')
const loading = ref(false)

const handleLogin = async () => {
  loading.value = true
  try {
    const data = await request('/login', {
      method: 'POST',
      body: JSON.stringify({ email: email.value, password: password.value })
    })
    auth.login(data.token)
    await navigateTo('/tasks')
  } catch (err: any) {
    alert(err.message || 'Login failed')
  } finally {
    loading.value = false
  }
}
</script>





<!--<template>-->
<!--  <div>-->
<!--    <h2>Login</h2>-->
<!--    <form @submit.prevent="handleLogin">-->
<!--      <input v-model="email" placeholder="Email" />-->
<!--      <input type="password" v-model="password" placeholder="Password" />-->
<!--      <button type="submit">{{ loading ? 'Logging in...' : 'Login' }}</button>-->
<!--    </form>-->
<!--  </div>-->
<!--</template>-->

<!--<script setup lang="ts">-->
<!--import { ref } from 'vue'-->
<!--import { useAuthStore } from '~/stores/auth.store'-->
<!--import { navigateTo } from '#app'-->

<!--const auth = useAuthStore()-->
<!--const email = ref('')-->
<!--const password = ref('')-->
<!--const loading = ref(false)-->

<!--const handleLogin = async () => {-->
<!--  loading.value = true-->
<!--  try {-->
<!--    await auth.login(email.value, password.value)-->
<!--    await navigateTo('/tasks')-->
<!--  } catch (err: any) {-->
<!--    alert(err.message || 'Login failed')-->
<!--  } finally {-->
<!--    loading.value = false-->
<!--  }-->
<!--}-->
<!--</script>-->


