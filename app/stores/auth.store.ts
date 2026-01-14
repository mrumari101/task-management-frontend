import { defineStore } from 'pinia'
import { useCookie } from '#app'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: '',
        isAuthenticated: false,
        isAuthLoaded: false
    }),
    actions: {
        initAuth() {
            const cookieToken = useCookie('token').value
            if (cookieToken) {
                this.token = cookieToken
                this.isAuthenticated = true
            }
            this.isAuthLoaded = true
        },
        login(token: string) {
            this.token = token
            this.isAuthenticated = true
            useCookie('token').value = token
        },
        logout() {
            this.token = ''
            this.isAuthenticated = false
            useCookie('token').value = ''
        }
    }
})



// // stores/auth.store.ts
// import { defineStore } from 'pinia'
// import {useCookie} from "#app";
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



// import { defineStore } from 'pinia'
//
// export const useAuthStore = defineStore('auth', {
//     state: () => ({
//         token: '',
//         isAuthenticated: false,
//         isAuthLoaded: false
//     }),
//
//     actions: {
//         initAuth() {
//             if (process.client) {
//                 const token = localStorage.getItem('token')
//                 if (token) {
//                     this.token = token
//                     this.isAuthenticated = true
//                 }
//                 this.isAuthLoaded = true
//             }
//         },
//
//         login(token: string) {
//             this.token = token
//             this.isAuthenticated = true
//             localStorage.setItem('token', token)
//         },
//
//         logout() {
//             this.token = ''
//             this.isAuthenticated = false
//             localStorage.removeItem('token')
//         }
//     }
// })







