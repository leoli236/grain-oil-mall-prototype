import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('../views/HomeView.vue'), meta: { tab: true, title: '老李粮油' } },
  { path: '/category', name: 'category', component: () => import('../views/CategoryView.vue'), meta: { tab: true, title: '分类' } },
  { path: '/cart', name: 'cart', component: () => import('../views/CartView.vue'), meta: { tab: true, title: '购物车' } },
  { path: '/profile', name: 'profile', component: () => import('../views/ProfileView.vue'), meta: { tab: true, title: '我的' } },
  { path: '/product/:id', name: 'product', component: () => import('../views/ProductDetailView.vue'), meta: { title: '商品详情' } },
  { path: '/checkout', name: 'checkout', component: () => import('../views/CheckoutView.vue'), meta: { title: '确认订单' } },
  { path: '/orders', name: 'orders', component: () => import('../views/OrdersView.vue'), meta: { title: '我的订单' } }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

export default router
