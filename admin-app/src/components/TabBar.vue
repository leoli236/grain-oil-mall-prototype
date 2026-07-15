<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useOrderStore } from '../store/useOrderStore'
import { computed } from 'vue'

const route = useRoute()
const router = useRouter()
const orderStore = useOrderStore()

const pendingCount = computed(() => orderStore.countByStatus('pending_ship'))

const tabs = [
  { name: 'dashboard', label: '工作台', icon: '🏠' },
  { name: 'products', label: '商品', icon: '📦' },
  { name: 'orders', label: '订单', icon: '🧾' },
  { name: 'mine', label: '我的', icon: '👤' }
]

function go(name) {
  if (route.name !== name) router.push({ name })
}
</script>

<template>
  <nav class="tabbar">
    <button
      v-for="t in tabs"
      :key="t.name"
      class="tabbar__item"
      :class="{ 'tabbar__item--active': route.name === t.name }"
      @click="go(t.name)"
    >
      <span class="tabbar__icon">
        {{ t.icon }}
        <span v-if="t.name === 'orders' && pendingCount > 0" class="tabbar__badge">{{ pendingCount }}</span>
      </span>
      <span class="tabbar__label">{{ t.label }}</span>
    </button>
  </nav>
</template>

<style scoped>
.tabbar {
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  bottom: 0;
  width: 100%;
  max-width: var(--content-max-width);
  height: calc(var(--tabbar-height) + env(safe-area-inset-bottom, 0px));
  padding-bottom: env(safe-area-inset-bottom, 0px);
  display: flex;
  background: var(--color-surface);
  box-shadow: var(--shadow-float);
  z-index: var(--z-nav);
}
.tabbar__item {
  flex: 1;
  border: none;
  background: transparent;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  color: var(--color-text-muted);
  padding-top: 6px;
}
.tabbar__item--active { color: var(--color-primary); }
.tabbar__icon {
  position: relative;
  font-size: 24px;
  line-height: 1;
}
.tabbar__label {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
}
.tabbar__item--active .tabbar__label { font-weight: var(--font-weight-bold); }
.tabbar__badge {
  position: absolute;
  top: -6px;
  right: -12px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  background: var(--color-danger);
  color: #fff;
  font-size: 11px;
  font-weight: var(--font-weight-bold);
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}
</style>
