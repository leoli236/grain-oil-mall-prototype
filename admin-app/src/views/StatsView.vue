<script setup>
import { computed } from 'vue'
import { useOrderStore } from '../store/useOrderStore'
import { useProductStore } from '../store/useProductStore'
import { db } from '../data/db'
import NavBar from '../components/NavBar.vue'

const orderStore = useOrderStore()
const productStore = useProductStore()

const trend = db.getSalesTrend()
const maxAmount = Math.max(...trend.map(t => t.amount))

const weekSales = computed(() => trend.reduce((s, t) => s + t.amount, 0))
const weekOrders = computed(() => trend.reduce((s, t) => s + t.orders, 0))
const avgOrder = computed(() => weekOrders.value ? (weekSales.value / weekOrders.value).toFixed(1) : 0)

// 热销排行
const topProducts = computed(() =>
  [...productStore.products].sort((a, b) => b.sales - a.sales).slice(0, 6)
)

// 分类销量占比
const catStats = computed(() => {
  const map = {}
  productStore.products.forEach(p => {
    map[p.categoryId] = (map[p.categoryId] || 0) + p.sales
  })
  const total = Object.values(map).reduce((s, v) => s + v, 0) || 1
  return productStore.categories.map(c => ({
    name: c.name,
    color: c.color,
    sales: map[c.id] || 0,
    pct: Math.round(((map[c.id] || 0) / total) * 100)
  })).sort((a, b) => b.sales - a.sales)
})
</script>

<template>
  <div class="page page-no-tab">
    <NavBar title="数据统计" back />

    <div class="page-scroll">
      <!-- 近7天概览 -->
      <div class="card">
        <div class="section-title" style="margin:0 0 12px">近 7 天经营</div>
        <div class="stat3">
          <div class="stat3__item">
            <div class="stat3__num">¥{{ weekSales }}</div>
            <div class="stat3__label">销售额</div>
          </div>
          <div class="stat3__item">
            <div class="stat3__num">{{ weekOrders }}</div>
            <div class="stat3__label">订单数</div>
          </div>
          <div class="stat3__item">
            <div class="stat3__num">¥{{ avgOrder }}</div>
            <div class="stat3__label">客单价</div>
          </div>
        </div>
      </div>

      <!-- 销售趋势柱状图 -->
      <div class="card mt-3">
        <div class="section-title" style="margin:0 0 16px">每日销售额趋势</div>
        <div class="bars">
          <div v-for="t in trend" :key="t.date" class="bar">
            <div class="bar__val">{{ t.amount }}</div>
            <div class="bar__track">
              <div class="bar__fill" :style="{ height: (t.amount / maxAmount * 100) + '%' }"></div>
            </div>
            <div class="bar__label">{{ t.date }}</div>
          </div>
        </div>
      </div>

      <!-- 热销排行 -->
      <div class="card mt-3">
        <div class="section-title" style="margin:0 0 12px">热销商品 TOP6</div>
        <div v-for="(p, i) in topProducts" :key="p.id" class="rank">
          <span class="rank__no" :class="'rank__no--' + (i + 1)">{{ i + 1 }}</span>
          <span class="rank__name">{{ p.name }}</span>
          <span class="rank__sales">{{ p.sales }} 件</span>
        </div>
      </div>

      <!-- 分类占比 -->
      <div class="card mt-3">
        <div class="section-title" style="margin:0 0 12px">分类销量占比</div>
        <div v-for="c in catStats" :key="c.name" class="catbar">
          <div class="catbar__head">
            <span class="catbar__name">{{ c.name }}</span>
            <span class="txt-sec">{{ c.sales }} 件 · {{ c.pct }}%</span>
          </div>
          <div class="catbar__track">
            <div class="catbar__fill" :style="{ width: c.pct + '%', background: c.color }"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stat3 { display: flex; }
.stat3__item { flex: 1; text-align: center; }
.stat3__num { font-size: var(--font-size-price); font-weight: var(--font-weight-bold); color: var(--color-primary); }
.stat3__label { font-size: var(--font-size-sm); color: var(--color-text-secondary); margin-top: 4px; }

.bars { display: flex; align-items: flex-end; gap: var(--space-2); height: 180px; }
.bar { flex: 1; display: flex; flex-direction: column; align-items: center; height: 100%; justify-content: flex-end; }
.bar__val { font-size: 11px; color: var(--color-text-secondary); margin-bottom: 4px; }
.bar__track { width: 60%; flex: 1; display: flex; align-items: flex-end; }
.bar__fill {
  width: 100%;
  background: linear-gradient(180deg, var(--color-primary) 0%, #F6C088 100%);
  border-radius: 6px 6px 0 0;
  min-height: 4px;
  transition: height .4s;
}
.bar__label { font-size: 11px; color: var(--color-text-muted); margin-top: 6px; }

.rank { display: flex; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--color-divider); }
.rank:last-child { border-bottom: none; }
.rank__no {
  width: 26px; height: 26px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: var(--font-size-sm); font-weight: var(--font-weight-bold);
  background: var(--color-surface-sunken); color: var(--color-text-secondary);
  margin-right: var(--space-3);
}
.rank__no--1 { background: #F4A261; color: #fff; }
.rank__no--2 { background: #E6B574; color: #fff; }
.rank__no--3 { background: #D98C45; color: #fff; }
.rank__name { flex: 1; font-size: var(--font-size-body); font-weight: var(--font-weight-medium); }
.rank__sales { font-size: var(--font-size-sm); color: var(--color-text-secondary); }

.catbar { margin-bottom: var(--space-4); }
.catbar:last-child { margin-bottom: 0; }
.catbar__head { display: flex; justify-content: space-between; margin-bottom: 6px; }
.catbar__name { font-size: var(--font-size-body); font-weight: var(--font-weight-medium); }
.catbar__track { height: 12px; background: var(--color-surface-sunken); border-radius: 999px; overflow: hidden; }
.catbar__fill { height: 100%; border-radius: 999px; transition: width .4s; }
</style>
