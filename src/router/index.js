import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/show_student',
    name: 'show_student',

    component: () => import( '../views/Show_student.vue')
  },
  {
    path: '/add_student',
    name: 'add_student',

    component: () => import( '../views/add_student.vue')
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router