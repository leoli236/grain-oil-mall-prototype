<template>
  <view class="pcard" @click="goDetail">
    <view class="pcard__img" :style="{ background: catColor }">
      <text>{{ catShort }}</text>
    </view>
    <view class="pcard__name">{{ product.name }}</view>
    <view class="pcard__spec">{{ product.spec }} · 库存{{ product.stock }}</view>
    <view class="pcard__bottom">
      <view class="pcard__price">¥{{ product.price }}<text class="unit">/{{ product.unit }}</text></view>
      <view class="pcard__add" @click.stop="onAdd">＋</view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { useCatalogStore } from '../store/catalog'
import { useCartStore } from '../store/cart'
import { toast } from '../store/index'

const props = defineProps({ product: { type: Object, required: true } })
const catalog = useCatalogStore()
const cart = useCartStore()

const cat = computed(() => catalog.categoryById(props.product.categoryId) || {})
const catColor = computed(() => cat.value.color || 'var(--color-primary)')
const catShort = computed(() => cat.value.short || '粮')

function goDetail() {
  uni.navigateTo({ url: '/pages/product/product?id=' + props.product.id })
}
function onAdd() {
  if (props.product.stock <= 0) { toast('该商品暂时缺货'); return }
  cart.add(props.product)
  toast('已加入购物车')
}
</script>

<style scoped>
.pcard {
  background: var(--color-bg-card);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card);
  padding: var(--space-3);
  display: flex;
  flex-direction: column;
}
.pcard__img {
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 34px;
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--space-2);
}
.pcard__name {
  font-size: var(--font-size-body);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  line-height: 1.35;
  height: 2.7em;
  overflow: hidden;
}
.pcard__spec {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  margin: var(--space-1) 0 var(--space-2);
}
.pcard__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
}
.pcard__price { color: var(--color-danger); font-weight: var(--font-weight-bold); font-size: var(--font-size-md); }
.pcard__price .unit { font-size: var(--font-size-sm); color: var(--color-text-muted); font-weight: var(--font-weight-normal); }
.pcard__add {
  width: 36px; height: 36px;
  border-radius: 50%;
  background: var(--color-primary);
  color: #fff;
  font-size: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.pcard__add:active { background: var(--color-primary-dark); }
</style>
