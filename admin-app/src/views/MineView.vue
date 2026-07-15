<script setup>
import { useRouter } from 'vue-router'
import { useAppStore } from '../store/useAppStore'
import { useProductStore } from '../store/useProductStore'
import { useOrderStore } from '../store/useOrderStore'

const router = useRouter()
const app = useAppStore()
const productStore = useProductStore()
const orderStore = useOrderStore()

const menus = [
  { label: '店铺设置', icon: '⚙️', to: 'settings' },
  { label: '数据统计', icon: '📊', to: 'stats' },
  { label: '商品管理', icon: '📦', to: 'products' },
  { label: '订单管理', icon: '🧾', to: 'orders' }
]

function logout() {
  sessionStorage.removeItem('laoli_logged')
  app.toast('已退出登录')
  router.replace({ name: 'login' })
}
</script>

<template>
  <div class="page page-scroll">
    <!-- 店主信息 -->
    <div class="mine-header">
      <div class="mine-avatar">粮</div>
      <div class="mine-info">
        <div class="mine-name">{{ app.store.name }}</div>
        <div class="mine-owner">店主：{{ app.store.owner }} · {{ app.store.phone }}</div>
      </div>
    </div>

    <!-- 概览 -->
    <div class="mine-stats card">
      <div class="mine-stat">
        <div class="mine-stat__num">{{ productStore.products.length }}</div>
        <div class="mine-stat__label">商品</div>
      </div>
      <div class="mine-stat">
        <div class="mine-stat__num">{{ orderStore.orders.length }}</div>
        <div class="mine-stat__label">订单</div>
      </div>
      <div class="mine-stat">
        <div class="mine-stat__num">{{ productStore.onSaleCount }}</div>
        <div class="mine-stat__label">在售</div>
      </div>
    </div>

    <!-- 菜单 -->
    <div class="card mine-menu">
      <button v-for="m in menus" :key="m.to" class="mine-menu__item" @click="router.push({ name: m.to })">
        <span class="mine-menu__icon">{{ m.icon }}</span>
        <span class="mine-menu__label">{{ m.label }}</span>
        <span class="mine-menu__arrow">›</span>
      </button>
    </div>

    <button class="btn btn--outline btn--block logout-btn" @click="logout">退出登录</button>
    <div class="mine-ver">老李粮油 · 商家管理 v1.0（原型演示）</div>
  </div>
</template>

<style scoped>
.mine-header { display: flex; align-items: center; gap: var(--space-4); padding: var(--space-4) var(--space-2) var(--space-5); }
.mine-avatar {
  width: 64px; height: 64px;
  border-radius: 20px;
  background: var(--color-primary);
  color: #fff; font-size: 32px; font-weight: var(--font-weight-bold);
  display: flex; align-items: center; justify-content: center;
  box-shadow: var(--shadow-card);
}
.mine-name { font-size: var(--font-size-title-lg); font-weight: var(--font-weight-bold); }
.mine-owner { font-size: var(--font-size-sm); color: var(--color-text-secondary); margin-top: 4px; }

.mine-stats { display: flex; }
.mine-stat { flex: 1; text-align: center; }
.mine-stat__num { font-size: var(--font-size-price); font-weight: var(--font-weight-bold); color: var(--color-text); }
.mine-stat__label { font-size: var(--font-size-sm); color: var(--color-text-secondary); margin-top: 4px; }

.mine-menu { margin-top: var(--space-3); padding: var(--space-2) 0; }
.mine-menu__item {
  width: 100%;
  display: flex; align-items: center;
  padding: var(--space-4);
  border: none; background: transparent;
  border-bottom: 1px solid var(--color-divider);
}
.mine-menu__item:last-child { border-bottom: none; }
.mine-menu__icon { font-size: 22px; margin-right: var(--space-3); }
.mine-menu__label { flex: 1; text-align: left; font-size: var(--font-size-body-lg); color: var(--color-text); }
.mine-menu__arrow { font-size: 22px; color: var(--color-text-muted); }

.logout-btn { margin-top: var(--space-5); color: var(--color-danger); }
.mine-ver { text-align: center; font-size: var(--font-size-xs); color: var(--color-text-muted); margin-top: var(--space-4); }
</style>
