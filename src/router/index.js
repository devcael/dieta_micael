import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/views/HomePage.vue'
import MealDetailPage from '@/views/MealDetailPage.vue'
import WorkoutDetailPage from '@/views/WorkoutDetailPage.vue'
import PantryPage from '@/views/PantryPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomePage },
    { path: '/refeicao/:id', component: MealDetailPage },
    { path: '/treino/:id', component: WorkoutDetailPage },
    { path: '/dispensa', component: PantryPage },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
