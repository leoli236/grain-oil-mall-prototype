<template>
  <view class="page cat">
    <view class="cat__search">
      <text>🔍</text>
      <input v-model="kw" class="cat__input" placeholder="搜索本类商品" confirm-type="search" />
    </view>
    <view class="cat__body">
      <view class="cat__side">
        <view
          v-for="c in catalog.categories"
          :key="c.id"
          class="cat__side-item"
          :class="{ 'cat__side-item--active': c.id === activeId }"
          @click="activeId = c.id"
        >{{ c.name }}</view>
      </view>
      <view class="cat__main">
        <view v-if="filtered.length === 0" class="empty">
          <view class="empty__icon">🛒</view>
          <view class="empty__text">没有找到相关商品</view>
        </view>
        <view v-else class="grid">
          <ProductCard v-for="p in filtered" :key="p.id" :product="p" />
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useCatalogStore } from '../../store/catalog'
import ProductCard from '../../components/ProductCard.vue'

const catalog = useCatalogStore()
const activeId = ref(catalog.categories[0].id)
const kw = ref('')

onLoad(() => {
  const jump = uni.getStorageSync('gy_cat_jump')
  if (jump) { activeId.value = jump; uni.removeStorageSync('gy_cat_jump') }
})

const filtered = computed(() => {
  let list = catalog.byCategory(activeId.value)
  const k = kw.value.trim().toLowerCase()
  if (k) list = list.filter((p) => p.name.toLowerCase().includes(k) || p.spec.toLowerCase().includes(k))
  return list
})
</script>

<style scoped>
.cat { background: var(--color-bg); }
.cat__search {
  display: flex; align-items: center; gap: 8px;
  margin: var(--space-3) var(--space-4);
  background: var(--color-bg-card);
  border-radius: var(--radius-pill);
  padding: 10px var(--space-4);
  box-shadow: var(--shadow-card);
}
.cat__input { border: none; outline: none; background: transparent; flex: 1; font-size: var(--font-size-body); color: var(--color-text); }
.cat__body { display: flex; align-items: flex-start; }
.cat__side {
  width: 96px; flex-shrink: 0;
  background: var(--color-bg-card);
  position: sticky; top: 0;
  align-self: flex-start;
}
.cat__side-item {
  padding: 16px 8px; text-align: center;
  font-size: var(--font-size-body); color: var(--color-text-secondary);
  border-left: 3px solid transparent;
}
.cat__side-item--active {
  background: var(--color-bg);
  color: var(--color-primary-dark);
  font-weight: var(--font-weight-bold);
  border-left-color: var(--color-primary);
}
.cat__main { flex: 1; padding: var(--space-3); }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-3); }
</style>
