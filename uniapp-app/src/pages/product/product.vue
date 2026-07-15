<template>
  <view class="page detail" v-if="product">
    <view class="detail__img" :style="{ background: catColor }">
      <text>{{ catShort }}</text>
    </view>
    <view class="detail__info">
      <view class="detail__name">{{ product.name }}</view>
      <view class="detail__meta">规格：{{ product.spec }} · 已售 {{ product.sales }}</view>
      <view class="detail__price">¥{{ product.price }}<text class="unit">/{{ product.unit }}</text></view>
      <view class="detail__stock" :class="{ 'detail__stock--low': product.stock <= 5 }">
        库存 {{ product.stock }} {{ product.unit }}{{ product.stock <= 5 ? '（紧张）' : '' }}
      </view>
      <view v-if="product.desc" class="detail__desc">{{ product.desc }}</view>
    </view>

    <view class="detail__qty">
      <text>购买数量</text>
      <view class="stepper">
        <view class="stepper__btn" @click="dec">－</view>
        <text class="stepper__num">{{ qty }}</text>
        <view class="stepper__btn" @click="inc">＋</view>
      </view>
    </view>

    <view class="detail__bar">
      <view class="detail__btn detail__btn--cart" :class="{ disabled: soldOut }" @click="addCart">加入购物车</view>
      <view class="detail__btn detail__btn--buy" :class="{ disabled: soldOut }" @click="buyNow">
        {{ soldOut ? '已售罄' : '立即购买' }}
      </view>
    </view>
  </view>
  <view v-else class="page">
    <view class="empty"><view class="empty__icon">🚫</view><view class="empty__text">商品不存在</view></view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useCatalogStore } from '../../store/catalog'
import { useCartStore } from '../../store/cart'
import { toast } from '../../store/index'

const catalog = useCatalogStore()
const cart = useCartStore()
const productId = ref('')
const qty = ref(1)

const product = computed(() => catalog.productById(productId.value))
const soldOut = computed(() => !product.value || product.value.stock <= 0)
const cat = computed(() => catalog.categoryById(product.value?.categoryId) || {})
const catColor = computed(() => cat.value.color || 'var(--color-primary)')
const catShort = computed(() => cat.value.short || '粮')

onLoad((opt) => {
  productId.value = opt.id || ''
  if (product.value) uni.setNavigationBarTitle({ title: product.value.name })
})

function inc() { if (product.value && qty.value < product.value.stock) qty.value++ }
function dec() { if (qty.value > 1) qty.value-- }
function addCart() {
  if (soldOut.value) { toast('该商品暂时缺货'); return }
  cart.add(product.value, qty.value)
  toast('已加入购物车')
}
function buyNow() {
  if (soldOut.value) { toast('该商品暂时缺货'); return }
  cart.add(product.value, qty.value)
  uni.switchTab({ url: '/pages/cart/cart' })
}
</script>

<style scoped>
.detail { background: var(--color-bg); padding-bottom: 84px; }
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
.stepper { display: flex; align-items: center; }
.stepper__btn { width: 40px; height: 40px; border: 1.5px solid var(--color-border); background: var(--color-bg-card); font-size: 22px; color: var(--color-text); display: flex; align-items: center; justify-content: center; }
.stepper__btn:first-child { border-radius: var(--radius-md) 0 0 var(--radius-md); }
.stepper__btn:last-child { border-radius: 0 var(--radius-md) var(--radius-md) 0; }
.stepper__num { width: 52px; text-align: center; font-size: var(--font-size-md); border-top: 1.5px solid var(--color-border); border-bottom: 1.5px solid var(--color-border); height: 40px; line-height: 40px; }
.detail__bar { position: fixed; left: 0; right: 0; bottom: 0; display: flex; gap: var(--space-3); padding: var(--space-3) var(--space-4); background: var(--color-bg-card); box-shadow: 0 -2px 12px rgba(42,31,20,.06); padding-bottom: calc(var(--space-3) + env(safe-area-inset-bottom,0px)); }
.detail__btn { flex: 1; height: 48px; display: flex; align-items: center; justify-content: center; border-radius: var(--radius-md); font-size: var(--font-size-md); font-weight: var(--font-weight-bold); }
.detail__btn--cart { background: var(--color-primary-bg); color: var(--color-primary-dark); }
.detail__btn--buy { background: var(--color-primary); color: #fff; }
.detail__btn.disabled { background: var(--color-border); color: var(--color-text-muted); }
</style>
