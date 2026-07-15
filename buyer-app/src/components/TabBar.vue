<template>
  <nav class="tabbar">
    <router-link to="/" class="tab" exact-active-class="tab--active">
      <span class="tab__icon">🏠</span><span class="tab__label">首页</span>
    </router-link>
    <router-link to="/category" class="tab" active-class="tab--active">
      <span class="tab__icon">📑</span><span class="tab__label">分类</span>
    </router-link>
    <router-link to="/cart" class="tab" active-class="tab--active">
      <span class="tab__icon">🛒</span><span class="tab__label">购物车</span>
      <span v-if="count > 0" class="tab__badge">{{ count > 99 ? '99+' : count }}</span>
    </router-link>
    <router-link to="/profile" class="tab" active-class="tab--active">
      <span class="tab__icon">👤</span><span class="tab__label">我的</span>
    </router-link>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useCartStore } from '../store/useCartStore'
const cart = useCartStore()
const count = computed(() => cart.totalCount)
</script>

<style scoped>
.tabbar {
  position: fixed;
  left: 0; right: 0; bottom: 0;
  height: calc(var(--tabbar-height) + env(safe-area-inset-bottom, 0px));
  padding-bottom: env(safe-area-inset-bottom, 0px);
  display: flex;
  background: var(--color-bg-card);
  box-shadow: 0 -2px 12px rgba(42, 31, 20, 0.06);
  z-index: var(--z-tab);
  border-top: 1px solid var(--color-border);
}
.tab {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  color: var(--color-text-muted);
  text-decoration: none;
  position: relative;
}
.tab__icon { font-size: 22px; line-height: 1; }
.tab__label { font-size: 12px; font-weight: var(--font-weight-medium); }
.tab--active { color: var(--color-primary-dark); }
.tab--active .tab__icon { transform: translateY(-1px); }
.tab__badge {
  position: absolute;
  top: 4px; right: 50%;
  transform: translateX(22px);
  min-width: 18px; height: 18px;
  padding: 0 4px;
  border-radius: 9px;
  background: var(--color-danger);
  color: #fff;
  font-size: 11px;
  line-height: 18px;
  text-align: center;
}
</style>
