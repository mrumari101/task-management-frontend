import { defineNuxtRouteMiddleware, navigateTo } from '#app'
import { useAuthStore } from '~/stores/auth.store'

export default defineNuxtRouteMiddleware((to) => {
    const auth = useAuthStore()

    // Wait until auth state is loaded
    if (!auth.isAuthLoaded) return

    // If user is NOT logged in and tries to access a protected page
    if (!auth.isAuthenticated && to.path !== '/login') {
        return navigateTo('/login')
    }

    // If user IS logged in and tries to access login
    if (auth.isAuthenticated && to.path === '/login') {
        return navigateTo('/tasks')
    }
})



// // stores/auth.store.ts
// import { defineStore } from 'pinia'
// import {useCookie} from "#imports";
//
// export const useAuthStore = defineStore('auth', {
//     state: () => ({
//         token: '',
//         isAuthenticated: false,
//         isAuthLoaded: false
//     }),
//     actions: {
//         initAuth() {
//             const token = useCookie('token').value
//             if (token) {
//                 this.token = token
//                 this.isAuthenticated = true
//             }
//             this.isAuthLoaded = true
//         },
//
//         login(token: string) {
//             this.token = token
//             this.isAuthenticated = true
//             useCookie('token').value = token
//         },
//
//         logout() {
//             this.token = ''
//             this.isAuthenticated = false
//             useCookie('token').value = ''
//         }
//     }
// })



// import { defineNuxtRouteMiddleware, navigateTo } from '#app'
// import { useAuthStore } from '~/stores/auth.store'
//
// export default defineNuxtRouteMiddleware((to) => {
//     const auth = useAuthStore()
//
//     // Wait for auth to initialize
//     if (!auth.isAuthLoaded) return
//
//     // If user is NOT authenticated and NOT going to login page → redirect
//     if (!auth.isAuthenticated && to.path !== '/login') {
//         return navigateTo('/login')
//     }
//
//     // If user IS authenticated and going to login page → redirect to tasks
//     if (auth.isAuthenticated && to.path === '/login') {
//         return navigateTo('/tasks')
//     }
// })







// import { defineNuxtRouteMiddleware, navigateTo, isClient } from '#app'
// import { useAuthStore } from '../stores/auth.store' // relative path
//
// export default defineNuxtRouteMiddleware((to) => {
//     if (!isClient) return
//
//     const auth = useAuthStore()
//
//     if (!auth.isAuthenticated && to.path !== '/login') return navigateTo('/login')
//     if (auth.isAuthenticated && to.path === '/login') return navigateTo('/tasks')
// })







// import { defineNuxtRouteMiddleware, navigateTo } from '#app'
// import { useAuthStore } from '../stores/auth.store'
//
// export default defineNuxtRouteMiddleware((to) => {
//     const auth = useAuthStore()
//     if (!auth.isAuthenticated && to.path !== '/login') return navigateTo('/login')
// })
