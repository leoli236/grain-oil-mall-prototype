<template>
  <div class="page page-no-tab cart">
    <NavBar title="购物车" :show-back="false" />
    <div v-if="cart.items.length === 0" class="empty">
      <div class="empty__icon">🛒</div>
      <div class="empty__text">购物车还是空的</div>
      <router-link to="/" class="btn btn--primary mt-3">去逛逛</router-link>
    </div>
    <div v-else class="cart__list">
      <div v-for="it in cart.items" :key="it.productId" class="cart__item">
        <div class="cart__check" :class="{ 'cart__check--on': it.checked }" @click="cart.toggle(it.productId)">✓</div>
        <div class="cart__img" :style="{ background: catColor(it) }">{{ catShort(it) }}</div>
        <div class="cart__mid">
          <div class="cart__name">{{ it.name }}</div>
          <div class="cart__spec">{{ it.spec }}</div>
          <div class="cart__price">¥{{ it.price }}/{{ it.unit }}</div>
        </div>
        <div class="cart__right">
          <div class="stepper">
            <button @click="cart.setQty(it.productId, it.qty - 1)">－</button>
            <span>{{ it.qty }}</span>
            <button @click="cart.setQty(it.productId, it.qty + 1)">＋</button>
          </div>
          <div class="cart__del" @click="cart.remove(it.productId)">删除</div>
        </div>
      </div>
    </div>

    <div v-if="cart.items.length" class="cart__bar">
      <div class="cart__all" @click="cart.toggleAll(!cart.allChecked)">
        <span class="cart__check" :class="{ 'cart__check--on': cart.allChecked }">✓</span> 全选
      </div>
      <div class="cart__total">合计 <b>¥{{ cart.totalPrice.toFixed(2) }}</b></div>
      <button class="cart__settle" :disabled="cart.checkedItems.length === 0" @click="goCheckout">去结算 ({{ cart.checkedItems.length }})</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '../store/useCartStore'
import { useCatalogStore } from '../store/useCatalogStore'
import NavBar from '../components/NavBar.vue'

const router = useRouter()
const cart = useCartStore()
const catalog = useCatalogStore()
function catColor(it) { return (catalog.categoryById(it.productId && findCat(it)) || {}).color || 'var(--color-primary)' }
function findCat(it) { const p = catalog.productById(it.productId); return p ? p.categoryId : '' }
function catShort(it) { const p = catalog.productById(it.productId); const c = p ? catalog.categoryById(p.categoryId) : {}; return c.short || '粮' }
function goCheckout() { router.push('/checkout') }
</script>

<style scoped>
.cart { background: var(--color-bg); padding-bottom: 72px; }
.cart__list { padding: var(--space-3); }
.cart__item { display: flex; align-items: center; gap: var(--space-3); background: var(--color-bg-card); border-radius: var(--radius-card); padding: var(--space-3); box-shadow: var(--shadow-card); margin-bottom: var(--space-3); }
.cart__check { width: 22px; height: 22px; border-radius: 50%; border: 2px solid var(--color-border); color: transparent; display: flex; align-items: center; justify-content: center; font-size: 14px; flex-shrink: 0; }
.cart__check--on { background: var(--color-primary); border-color: var(--color-primary); color: #fff; }
.cart__img { width: 56px; height: 56px; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 22px; font-weight: var(--font-weight-bold); flex-shrink: 0; }
.cart__mid { flex: 1; min-width: 0; }
.cart__name { font-size: var(--font-size-body); font-weight: var(--font-weight-bold); color: var(--color-text); }
.cart__spec { font-size: var(--font-size-sm); color: var(--color-text-muted); margin: 2px 0; }
.cart__price { font-size: var(--font-size-body); color: var(--color-danger); font-weight: var(--font-weight-bold); }
.cart__right { display: flex; flex-direction: column; align-items: flex-end; gap: 8px; }
.stepper { display: flex; }
.stepper button { width: 30px; height: 30px; border: 1.5px solid var(--color-border); background: var(--color-bg-card); font-size: 18px; color: var(--color-text); }
.stepper button:first-child { border-radius: var(--radius-sm) 0 0 var(--radius-sm); }
.stepper button:last-child { border-radius: 0 var(--radius-sm) var(--radius-sm) 0; }
.stepper span { width: 38px; text-align: center; font-size: var(--font-size-body); border-top: 1.5px solid var(--color-border); border-bottom: 1.5px solid var(--color-border); height: 30px; line-height: 30px; }
.cart__del { font-size: var(--font-size-sm); color: var(--color-text-muted); }
.cart__bar { position: fixed; left: 0; right: 0; bottom: 0; display: flex; align-items: center; gap: var(--space-3); padding: var(--space-3) var(--space-4); background: var(--color-bg-card); box-shadow: 0 -2px 12px rgba(42,31,20,.06); padding-bottom: calc(var(--space-3) + env(safe-area-inset-bottom,0px)); }
.cart__all { display: flex; align-items: center; gap: 6px; font-size: var(--font-size-body); color: var(--color-text); }
.cart__total { flex: 1; text-align: right; font-size: var(--font-size-body); color: var(--color-text-secondary); }
.cart__total b { color: var(--color-danger); font-size: var(--font-size-lg); }
.cart__settle { height: 44px; padding: 0 var(--space-5); border: none; border-radius: var(--radius-md); background: var(--color-primary); color: #fff; font-size: var(--font-size-md); font-weight: var(--font-weight-bold); }
.cart__settle:disabled { background: var(--color-border); color: var(--color-text-muted); }
</style>
