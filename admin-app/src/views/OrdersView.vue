<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useOrderStore, ORDER_STATUS } from '../store/useOrderStore'
import { useAppStore } from '../store/useAppStore'
import NavBar from '../components/NavBar.vue'

const router = useRouter()
const orderStore = useOrderStore()
const app = useAppStore()

const tabs = [
  { key: 'all', label: '全部' },
  { key: 'pending_pay', label: '待付款' },
  { key: 'pending_ship', label: '待发货' },
  { key: 'pending_receive', label: '待收货' },
  { key: 'done', label: '已完成' },
  { key: 'cancelled', label: '已取消' }
]
const active = ref('pending_ship')

const list = computed(() => {
  const arr = orderStore.byStatus(active.value)
  return [...arr].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
})

function statusMeta(k) { return ORDER_STATUS[k] || {} }
function count(k) { return k === 'all' ? orderStore.orders.length : orderStore.countByStatus(k) }

function goDetail(o) { router.push({ name: 'order-detail', params: { id: o.id } }) }

function confirmPay(o) { orderStore.confirmPay(o.id); app.toast('已确认收款') }
function ship(o) { orderStore.ship(o.id); app.toast('已发货：' + o.customerName) }
function complete(o) { orderStore.complete(o.id); app.toast('订单已完成') }
</script>

<template>
  <div class="page">
    <NavBar title="订单管理" :back="false" />

    <div class="order-tabs">
      <div class="chips">
        <button
          v-for="t in tabs"
          :key="t.key"
          class="chip"
          :class="{ 'chip--active': active === t.key }"
          @click="active = t.key"
        >{{ t.label }}<span v-if="count(t.key)" class="chip-count">{{ count(t.key) }}</span></button>
      </div>
    </div>

    <div class="page-scroll" style="padding-top:0">
      <div v-if="list.length === 0" class="empty">
        <div class="empty__icon">🧾</div>
        <div class="empty__text">暂无该状态的订单</div>
      </div>

      <div v-for="o in list" :key="o.id" class="card order" @click="goDetail(o)">
        <div class="flex-between order__head">
          <div class="order__cust">
            <span class="order__name">{{ o.customerName }}</span>
            <span class="order__way">{{ o.deliveryType }}</span>
          </div>
          <span class="tag" :style="{ background: statusMeta(o.status).bg, color: statusMeta(o.status).color }">
            {{ statusMeta(o.status).label }}
          </span>
        </div>

        <div class="order__items txt-sec">
          {{ o.items.map(i => i.name + '×' + i.qty).join('，') }}
        </div>

        <div class="flex-between order__foot">
          <span class="txt-muted order__time">{{ o.createdAt }}</span>
          <span class="txt-price" style="font-size:22px">¥{{ o.payAmount }}</span>
        </div>

        <div class="order__ops" v-if="['pending_pay','pending_ship','pending_receive'].includes(o.status)">
          <button v-if="o.status === 'pending_pay'" class="btn btn--sm btn--primary" @click.stop="confirmPay(o)">确认收款</button>
          <button v-if="o.status === 'pending_ship'" class="btn btn--sm btn--primary" @click.stop="ship(o)">立即发货</button>
          <button v-if="o.status === 'pending_receive'" class="btn btn--sm btn--primary" @click.stop="complete(o)">确认完成</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.order-tabs { padding: var(--space-3) var(--space-4); }
.chip-count { margin-left: 5px; font-size: 12px; opacity: .9; }

.order { margin-bottom: var(--space-3); }
.order__head { margin-bottom: var(--space-2); }
.order__name { font-size: var(--font-size-body-lg); font-weight: var(--font-weight-bold); }
.order__way { font-size: var(--font-size-sm); color: var(--color-text-secondary); margin-left: 8px; }
.order__items { font-size: var(--font-size-sm); line-height: 1.5; }
.order__foot { margin-top: var(--space-3); }
.order__time { font-size: var(--font-size-sm); }
.order__ops { display: flex; justify-content: flex-end; margin-top: var(--space-3); }
.order__ops .btn { min-width: 120px; }
</style>
