import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'login', component: () => import('../views/LoginView.vue'), meta: { noTab: true } },
  { path: '/dashboard', name: 'dashboard', component: () => import('../views/DashboardView.vue'), meta: { tab: true, title: '工作台' } },
  { path: '/products', name: 'products', component: () => import('../views/ProductsView.vue'), meta: { tab: true, title: '商品' } },
  { path: '/product/edit/:id?', name: 'product-edit', component: () => import('../views/ProductEditView.vue'), meta: { title: '商品编辑' } },
  { path: '/orders', name: 'orders', component: () => import('../views/OrdersView.vue'), meta: { tab: true, title: '订单' } },
  { path: '/order/:id', name: 'order-detail', component: () => import('../views/OrderDetailView.vue'), meta: { title: '订单详情' } },
  { path: '/stats', name: 'stats', component: () => import('../views/StatsView.vue'), meta: { title: '数据统计' } },
  { path: '/mine', name: 'mine', component: () => import('../views/MineView.vue'), meta: { tab: true, title: '我的' } },
  { path: '/settings', name: 'settings', component: () => import('../views/SettingsView.vue'), meta: { title: '店铺设置' } }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

// 简单登录守卫
router.beforeEach((to, from, next) => {
  const logged = sessionStorage.getItem('laoli_logged') === '1'
  if (to.name !== 'login' && !logged) {
    next({ name: 'login' })
  } else {
    next()
  }
})

export default router
