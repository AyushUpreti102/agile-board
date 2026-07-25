export default [
  {
    name: 'login',
    path: '/login',
    component: () => import('@/views/LoginPage.vue'),
  },
  {
    name: 'signup',
    path: '/signup',
    component: () => import('@/views/SignupPage.vue'),
  },
  {
    name: 'dashboard',
    path: '/',
    meta: {
      requireAuth: true,
    },
    component: () => import('@/views/DashboardPage.vue'),
  },
]
