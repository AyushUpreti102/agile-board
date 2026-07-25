import { createRouter, createWebHistory } from 'vue-router'
import routes from './routes'
import { getAccessToken } from '@/utils/authUtils'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to) => {
  const token = getAccessToken()
  if (to.meta.requireAuth && !token) {
    return { name: 'login' }
  } else if (to.path === '/login' && token) {
    return { name: 'dashboard' }
  }
})

export default router
