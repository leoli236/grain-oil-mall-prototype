<template>
  <div class="page page-no-tab home">
    <!-- 顶部搜索 -->
    <div class="home__top">
      <div class="home__search" @click="goCategory">
        <span class="home__search-ico">🔍</span>
        <span class="home__search-ph">搜索 大米 / 面粉 / 食用油…</span>
      </div>
    </div>

    <!-- 店铺公告 -->
    <div class="home__notice">
      <span class="home__notice-tag">公告</span>
      <span class="home__notice-text">{{ catalog.shop.notice }}</span>
    </div>

    <!-- 分类快捷入口 -->
    <div class="home__cats">
      <div v-for="c in catalog.categories" :key="c.id" class="home__cat" @click="goCategory(c.id)">
        <div class="home__cat-ico" :style="{ background: c.color }">{{ c.short }}</div>
        <div class="home__cat-name">{{ c.name }}</div>
      </div>
    </div>

    <!-- 热销推荐 -->
    <div class="section-title">🔥 街坊热销</div>
    <div class="grid">
      <ProductCard v-for="p in catalog.hot" :key="p.id" :product="p" />
    </div>

    <div class="home__foot">老李粮油 · 县城街坊的粮仓</div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCatalogStore } from '../store/useCatalogStore'
import ProductCard from '../components/ProductCard.vue'

const router = useRouter()
const catalog = useCatalogStore()
function goCategory(catId) {
  router.push(catId ? '/category?cat=' + catId : '/category')
}
</script>

<style scoped>
.home { background: var(--color-bg); }
.home__top { padding: var(--space-4) var(--space-4) 0; }
.home__search {
  display: flex; align-items: center; gap: 8px;
  background: var(--color-bg-card);
  border-radius: var(--radius-pill);
  padding: 12px var(--space-4);
  box-shadow: var(--shadow-card);
}
.home__search-ico { font-size: 18px; }
.home__search-ph { color: var(--color-text-muted); font-size: var(--font-size-body); }
.home__notice {
  display: flex; align-items: center; gap: 8px;
  margin: var(--space-4);
  background: var(--color-primary-bg);
  border-radius: var(--radius-md);
  padding: 10px var(--space-4);
}
.home__notice-tag {
  flex-shrink: 0;
  background: var(--color-primary); color: #fff;
  font-size: var(--font-size-sm); font-weight: var(--font-weight-bold);
  padding: 3px 8px; border-radius: var(--radius-sm);
}
.home__notice-text { font-size: var(--font-size-body); color: var(--color-primary-dark); }
.home__cats {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: var(--space-3); margin: 0 var(--space-4) var(--space-3);
}
.home__cat { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.home__cat-ico {
  width: 56px; height: 56px; border-radius: 18px;
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 24px; font-weight: var(--font-weight-bold);
}
.home__cat-name { font-size: var(--font-size-body); color: var(--color-text); font-weight: var(--font-weight-medium); }
.grid {
  display: grid; grid-template-columns: 1fr 1fr;
  gap: var(--space-3); padding: 0 var(--space-4);
}
.home__foot { text-align: center; color: var(--color-text-muted); font-size: var(--font-size-sm); margin: var(--space-6) 0; }
</style>
