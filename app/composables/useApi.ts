import { ref } from 'vue'
import { useAuthStore } from '~/stores/auth.store'

export function useApi() {
    const baseURL = 'http://localhost:8000/api'
    const auth = useAuthStore()
    const error = ref<string | null>(null)

    const request = async (url: string, options: RequestInit = {}) => {
        try {
            error.value = null
            const headers: HeadersInit = {
                'Content-Type': 'application/json',
                ...options.headers,
            }
            if (auth.token) headers['Authorization'] = `Bearer ${auth.token}`

            const res = await fetch(`${baseURL}${url}`, { ...options, headers })
            const data = await res.json()

            if (!res.ok) throw new Error(data.message || 'API Error')
            return data
        } catch (err: any) {
            error.value = err.message
            throw err
        }
    }

    return { request, error }
}


