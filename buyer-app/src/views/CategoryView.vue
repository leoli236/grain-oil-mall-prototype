<template>
  <div class="page page-no-tab cat">
    <NavBar title="分类" :show-back="false" />
    <div class="cat__search">
      <span>🔍</span>
      <input v-model="kw" class="cat__input" placeholder="搜索本类商品" />
    </div>
    <div class="cat__body">
      <!-- 左侧分类 -->
      <div class="cat__side">
        <div
          v-for="c in catalog.categories"
          :key="c.id"
          class="cat__side-item"
          :class="{ 'cat__side-item--active': c.id === activeId }"
          @click="activeId = c.id"
        >{{ c.name }}</div>
      </div>
      <!-- 右侧商品 -->
      <div class="cat__main">
        <div v-if="filtered.length === 0" class="empty">
          <div class="empty__icon">🛒</div>
          <div class="empty__text">没有找到相关商品</div>
        </div>
        <div v-else class="grid">
          <ProductCard v-for="p in filtered" :key="p.id" :product="p" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useCatalogStore } from '../store/useCatalogStore'
import NavBar from '../components/NavBar.vue'
import ProductCard from '../components/ProductCard.vue'

const route = useRoute()
const catalog = useCatalogStore()
const activeId = ref(route.query.cat || catalog.categories[0].id)
const kw = ref('')

watch(() => route.query.cat, (v) => { if (v) activeId.value = v })

const filtered = computed(() => {
  let list = catalog.byCategory(activeId.value)
  const k = kw.value.trim().toLowerCase()
  if (k) list = list.filter((p) => p.name.toLowerCase().includes(k) || p.spec.toLowerCase().includes(k))
  return list
})
</script>

<style scoped>
.cat { background: var(--color-bg); height: 100vh; display: flex; flex-direction: column; }
.cat__search {
  display: flex; align-items: center; gap: 8px;
  margin: var(--space-3) var(--space-4);
  background: var(--color-bg-card);
  border-radius: var(--radius-pill);
  padding: 10px var(--space-4);
  box-shadow: var(--shadow-card);
}
.cat__input { border: none; outline: none; background: transparent; flex: 1; font-size: var(--font-size-body); color: var(--color-text); }
.cat__body { flex: 1; display: flex; overflow: hidden; }
.cat__side {
  width: 96px; flex-shrink: 0;
  background: var(--color-bg-card);
  overflow-y: auto;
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
.cat__main { flex: 1; overflow-y: auto; padding: var(--space-3); }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-3); }
</style>
