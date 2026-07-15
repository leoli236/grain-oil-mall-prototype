<template>
  <div class="page page-no-tab detail" v-if="product">
    <NavBar :title="product.name" />
    <div class="detail__img" :style="{ background: catColor }">
      <span>{{ catShort }}</span>
    </div>
    <div class="detail__info">
      <div class="detail__name">{{ product.name }}</div>
      <div class="detail__meta">规格：{{ product.spec }} · 已售 {{ product.sales }}</div>
      <div class="detail__price">¥{{ product.price }}<span class="unit">/{{ product.unit }}</span></div>
      <div class="detail__stock" :class="{ 'detail__stock--low': product.stock <= 5 }">
        库存 {{ product.stock }} {{ product.unit }}{{ product.stock <= 5 ? '（紧张）' : '' }}
      </div>
      <div v-if="product.desc" class="detail__desc">{{ product.desc }}</div>
    </div>

    <div class="detail__qty">
      <span>购买数量</span>
      <div class="stepper">
        <button @click="dec">－</button>
        <span>{{ qty }}</span>
        <button @click="inc">＋</button>
      </div>
    </div>

    <div class="detail__bar">
      <button class="detail__btn detail__btn--cart" :disabled="soldOut" @click="addCart">加入购物车</button>
      <button class="detail__btn detail__btn--buy" :disabled="soldOut" @click="buyNow">
        {{ soldOut ? '已售罄' : '立即购买' }}
      </button>
    </div>
  </div>
  <div v-else class="page"><div class="empty"><div class="empty__icon">🚫</div><div class="empty__text">商品不存在</div></div></div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCatalogStore } from '../store/useCatalogStore'
import { useCartStore } from '../store/useCartStore'
import { useToast } from '../store/useToast'
import NavBar from '../components/NavBar.vue'

const route = useRoute()
const router = useRouter()
const catalog = useCatalogStore()
const cart = useCartStore()
const toast = useToast()

const product = computed(() => catalog.productById(route.params.id))
const qty = ref(1)
const soldOut = computed(() => !product.value || product.value.stock <= 0)
const cat = computed(() => catalog.categoryById(product.value?.categoryId) || {})
const catColor = computed(() => cat.value.color || 'var(--color-primary)')
const catShort = computed(() => cat.value.short || '粮')

function inc() { if (product.value && qty.value < product.value.stock) qty.value++ }
function dec() { if (qty.value > 1) qty.value-- }
function addCart() {
  cart.add(product.value, qty.value)
  toast.show('已加入购物车')
}
function buyNow() {
  cart.add(product.value, qty.value)
  router.push('/cart')
}
</script>

<style scoped>
.detail { background: var(--color-bg); padding-bottom: 72px; }
.detail__img {
  width: 100%; aspect-ratio: 1/1; max-height: 320px;
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 88px; font-weight: var(--font-weight-bold);
}
.detail__info { background: var(--color-bg-card); margin: var(--space-3); border-radius: var(--radius-card); padding: var(--space-4); box-shadow: var(--shadow-card); }
.detail__name { font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); color: var(--color-text); }
.detail__meta { font-size: var(--font-size-body); color: var(--color-text-muted); margin: var(--space-2) 0; }
.detail__price { color: var(--color-danger); font-size: 28px; font-weight: var(--font-weight-bold); }
.detail__price .unit { font-size: var(--font-size-body); color: var(--color-text-muted); font-weight: var(--font-weight-normal); }
.detail__stock { font-size: var(--font-size-body); color: var(--color-text-secondary); margin-top: var(--space-2); }
.detail__stock--low { color: var(--color-danger); }
.detail__desc { font-size: var(--font-size-body); color: var(--color-text-secondary); margin-top: var(--space-3); line-height: 1.6; }
.detail__qty { display: flex; align-items: center; justify-content: space-between; background: var(--color-bg-card); margin: 0 var(--space-3) var(--space-3); border-radius: var(--radius-card); padding: var(--space-4); box-shadow: var(--shadow-card); }
.stepper { display: flex; align-items: center; gap: 0; }
.stepper button { width: 40px; height: 40px; border: 1.5px solid var(--color-border); background: var(--color-bg-card); font-size: 22px; color: var(--color-text); }
.stepper button:first-child { border-radius: var(--radius-md) 0 0 var(--radius-md); }
.stepper button:last-child { border-radius: 0 var(--radius-md) var(--radius-md) 0; }
.stepper span { width: 52px; text-align: center; font-size: var(--font-size-md); border-top: 1.5px solid var(--color-border); border-bottom: 1.5px solid var(--color-border); height: 40px; line-height: 40px; }
.detail__bar { position: fixed; left: 0; right: 0; bottom: 0; display: flex; gap: var(--space-3); padding: var(--space-3) var(--space-4); background: var(--color-bg-card); box-shadow: 0 -2px 12px rgba(42,31,20,.06); padding-bottom: calc(var(--space-3) + env(safe-area-inset-bottom,0px)); }
.detail__btn { flex: 1; height: 48px; border: none; border-radius: var(--radius-md); font-size: var(--font-size-md); font-weight: var(--font-weight-bold); }
.detail__btn--cart { background: var(--color-primary-bg); color: var(--color-primary-dark); }
.detail__btn--buy { background: var(--color-primary); color: #fff; }
.detail__btn:disabled { background: var(--color-border); color: var(--color-text-muted); }
</style>
