<template>
  <div class="pcard" @click="goDetail">
    <div class="pcard__img" :style="{ background: catColor }">
      <span>{{ catShort }}</span>
    </div>
    <div class="pcard__name">{{ product.name }}</div>
    <div class="pcard__spec">{{ product.spec }} · 库存{{ product.stock }}</div>
    <div class="pcard__bottom">
      <div class="pcard__price">¥{{ product.price }}<span class="unit">/{{ product.unit }}</span></div>
      <button class="pcard__add" @click.stop="onAdd" aria-label="加入购物车">＋</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCatalogStore } from '../store/useCatalogStore'
import { useCartStore } from '../store/useCartStore'
import { useToast } from '../store/useToast'

const props = defineProps({ product: { type: Object, required: true } })
const router = useRouter()
const catalog = useCatalogStore()
const cart = useCartStore()
const toast = useToast()

const cat = computed(() => catalog.categoryById(props.product.categoryId) || {})
const catColor = computed(() => cat.value.color || 'var(--color-primary)')
const catShort = computed(() => cat.value.short || '粮')

function goDetail() { router.push('/product/' + props.product.id) }
function onAdd() {
  cart.add(props.product)
  toast.show('已加入购物车')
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
  display: flex; align-items: center; justify-content: center;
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
.pcard__bottom { display: flex; align-items: center; justify-content: space-between; margin-top: auto; }
.pcard__price { color: var(--color-danger); font-weight: var(--font-weight-bold); font-size: var(--font-size-md); }
.pcard__price .unit { font-size: var(--font-size-sm); color: var(--color-text-muted); font-weight: var(--font-weight-normal); }
.pcard__add {
  width: 36px; height: 36px;
  border-radius: 50%;
  background: var(--color-primary);
  color: #fff;
  font-size: 22px;
  border: none;
  display: flex; align-items: center; justify-content: center;
}
.pcard__add:active { background: var(--color-primary-dark); }
</style>
