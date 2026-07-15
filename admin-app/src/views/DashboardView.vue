<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useOrderStore } from '../store/useOrderStore'
import { useProductStore } from '../store/useProductStore'
import { useAppStore } from '../store/useAppStore'

const router = useRouter()
const orderStore = useOrderStore()
const productStore = useProductStore()
const app = useAppStore()

const todaySales = computed(() => orderStore.todaySales.toFixed(2))
const todayCount = computed(() => orderStore.todayOrders.length)
const pendingShip = computed(() => orderStore.countByStatus('pending_ship'))
const lowStock = computed(() => productStore.lowStockList.length + productStore.outStockList.length)

const quickItems = [
  { label: '订单', icon: '🧾', to: 'orders' },
  { label: '商品', icon: '📦', to: 'products' },
  { label: '统计', icon: '📊', to: 'stats' },
  { label: '设置', icon: '⚙️', to: 'settings' }
]

const pendingOrders = computed(() => orderStore.pendingShip.slice(0, 3))

function goOrder(id) { router.push({ name: 'order-detail', params: { id } }) }
function ship(o) {
  orderStore.ship(o.id)
  app.toast('已发货：' + o.customerName)
}
</script>

<template>
  <div class="page page-scroll">
    <div class="dash-header">
      <div>
        <div class="dash-hello">{{ app.store.owner }}，早上好 👋</div>
        <div class="dash-store">{{ app.store.name }} · {{ app.store.businessHours }}</div>
      </div>
    </div>

    <!-- 核心数据卡 -->
    <div class="stat-hero">
      <div class="stat-hero__label">今日销售额（元）</div>
      <div class="stat-hero__value">¥{{ todaySales }}</div>
      <div class="stat-hero__sub">今日订单 {{ todayCount }} 单</div>
    </div>

    <!-- 待办卡片 -->
    <div class="stat-row">
      <div class="stat-mini" @click="router.push({ name: 'orders' })">
        <div class="stat-mini__num" :class="{ 'is-alert': pendingShip > 0 }">{{ pendingShip }}</div>
        <div class="stat-mini__label">待发货</div>
      </div>
      <div class="stat-mini" @click="router.push({ name: 'products' })">
        <div class="stat-mini__num" :class="{ 'is-alert': lowStock > 0 }">{{ lowStock }}</div>
        <div class="stat-mini__label">库存预警</div>
      </div>
      <div class="stat-mini" @click="router.push({ name: 'stats' })">
        <div class="stat-mini__num">{{ productStore.onSaleCount }}</div>
        <div class="stat-mini__label">在售商品</div>
      </div>
    </div>

    <!-- 快捷入口 -->
    <div class="quick">
      <button v-for="q in quickItems" :key="q.to" class="quick__item" @click="router.push({ name: q.to })">
        <span class="quick__icon">{{ q.icon }}</span>
        <span class="quick__label">{{ q.label }}</span>
      </button>
    </div>

    <!-- 待处理订单 -->
    <div class="flex-between mt-4 mb-2">
      <div class="section-title" style="margin:0">待发货订单</div>
      <span class="txt-sec" style="font-size:14px" @click="router.push({ name: 'orders' })">全部 ›</span>
    </div>

    <div v-if="pendingOrders.length === 0" class="empty">
      <div class="empty__icon">🎉</div>
      <div class="empty__text">没有待发货订单，都处理完啦</div>
    </div>

    <div v-for="o in pendingOrders" :key="o.id" class="card order-mini" @click="goOrder(o.id)">
      <div class="flex-between">
        <div class="order-mini__name">{{ o.customerName }}</div>
        <div class="txt-price" style="font-size:20px">¥{{ o.payAmount }}</div>
      </div>
      <div class="txt-sec order-mini__addr">{{ o.deliveryType }} · {{ o.address }}</div>
      <div class="order-mini__items txt-muted">
        {{ o.items.map(i => i.name + '×' + i.qty).join('，') }}
      </div>
      <button class="btn btn--primary btn--block mt-3" @click.stop="ship(o)">一键发货</button>
    </div>
  </div>
</template>

<style scoped>
.dash-header { padding: var(--space-2) 0 var(--space-4); }
.dash-hello { font-size: var(--font-size-title-lg); font-weight: var(--font-weight-bold); }
.dash-store { font-size: var(--font-size-sm); color: var(--color-text-secondary); margin-top: 4px; }

.stat-hero {
  background: linear-gradient(135deg, var(--color-primary) 0%, #F0B27A 100%);
  border-radius: var(--radius-card);
  padding: var(--space-5);
  color: #fff;
  box-shadow: var(--shadow-card);
}
.stat-hero__label { font-size: var(--font-size-body); opacity: .95; }
.stat-hero__value { font-size: 40px; font-weight: var(--font-weight-bold); line-height: 1.1; margin: 6px 0; }
.stat-hero__sub { font-size: var(--font-size-sm); opacity: .95; }

.stat-row { display: flex; gap: var(--space-3); margin-top: var(--space-3); }
.stat-mini {
  flex: 1;
  background: var(--color-surface);
  border-radius: var(--radius-card);
  padding: var(--space-4) var(--space-2);
  text-align: center;
  box-shadow: var(--shadow-card);
}
.stat-mini__num { font-size: var(--font-size-price); font-weight: var(--font-weight-bold); color: var(--color-text); }
.stat-mini__num.is-alert { color: var(--color-danger); }
.stat-mini__label { font-size: var(--font-size-sm); color: var(--color-text-secondary); margin-top: 4px; }

.quick {
  display: flex;
  background: var(--color-surface);
  border-radius: var(--radius-card);
  padding: var(--space-4) 0;
  margin-top: var(--space-3);
  box-shadow: var(--shadow-card);
}
.quick__item {
  flex: 1;
  border: none;
  background: transparent;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.quick__icon { font-size: 28px; }
.quick__label { font-size: var(--font-size-sm); color: var(--color-text-secondary); }

.order-mini { margin-top: var(--space-3); }
.order-mini__name { font-size: var(--font-size-body-lg); font-weight: var(--font-weight-bold); }
.order-mini__addr { font-size: var(--font-size-sm); margin-top: 4px; }
.order-mini__items { font-size: var(--font-size-sm); margin-top: 6px; }
</style>
