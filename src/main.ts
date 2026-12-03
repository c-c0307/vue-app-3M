import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

import { createRouter, createWebHistory } from 'vue-router'

import Toppage from './Toppage.vue'
import Postpage from './Postpage.vue'
import PostIDpage from './PostIDpage.vue'

const routes = [
  { path: '/', component: Toppage },
  { path: '/post', component: Postpage },
  { path: '/post/:id', component: PostIDpage },
  { path : '/user', component: () => import('./Userpage.vue') }
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

createApp(App).use(router).mount('#app')
