<template>
  <div class="page page-no-tab orders">
    <NavBar title="我的订单" />
    <div class="orders__tabs">
      <div v-for="t in tabs" :key="t.key" class="orders__tab" :class="{ 'orders__tab--active': active === t.key }" @click="active = t.key">
        {{ t.label }}
      </div>
    </div>

    <div class="orders__list">
      <div v-if="list.length === 0" class="empty">
        <div class="empty__icon">📦</div>
        <div class="empty__text">这里还没有订单</div>
      </div>
      <div v-for="o in list" :key="o.id" class="ocard">
        <div class="ocard__head">
          <span class="ocard__id">{{ o.id }}</span>
          <span class="tag" :style="statusStyle(o.status)">{{ STATUS_TEXT[o.status] }}</span>
        </div>
        <div class="ocard__items">
          <div v-for="it in o.items" :key="it.productId" class="ocard__item">
            <span>{{ it.name }} <span class="ocard__spec">{{ it.spec }}</span></span>
            <span class="ocard__qty">x{{ it.qty }}</span>
          </div>
        </div>
        <div class="ocard__foot">
          <span class="ocard__addr">{{ o.deliveryType }} · {{ o.address }}</span>
          <span class="ocard__amount">实付 <b>¥{{ o.payAmount.toFixed(2) }}</b></span>
        </div>
        <div class="ocard__actions" v-if="o.status === 'pending_ship' || o.status === 'pending_receive'">
          <button v-if="o.status === 'pending_ship'" class="btn btn--sm btn--outline" @click="cancel(o.id)">取消订单</button>
          <button v-if="o.status === 'pending_receive'" class="btn btn--sm btn--primary" @click="receive(o.id)">确认收货</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useOrderStore, STATUS_TEXT } from '../store/useOrderStore'
import { useToast } from '../store/useToast'
import NavBar from '../components/NavBar.vue'

const route = useRoute()
const orderStore = useOrderStore()
const toast = useToast()

const tabs = [
  { key: 'all', label: '全部' },
  { key: 'pending_ship', label: '待发货' },
  { key: 'pending_receive', label: '待收货' },
  { key: 'done', label: '已完成' },
  { key: 'cancelled', label: '已取消' }
]
const active = ref(route.query.status || 'all')
watch(() => route.query.status, (v) => { if (v) active.value = v })

const list = computed(() => orderStore.listByStatus(active.value))

function statusStyle(s) {
  const map = {
    pending_pay: { background: 'var(--color-warning-bg)', color: 'var(--color-warning)' },
    pending_ship: { background: 'var(--color-primary-bg)', color: 'var(--color-primary-dark)' },
    pending_receive: { background: 'var(--color-info-bg)', color: 'var(--color-info)' },
    done: { background: 'var(--color-success-bg)', color: 'var(--color-success)' },
    cancelled: { background: 'var(--color-bg)', color: 'var(--color-text-muted)' }
  }
  return map[s] || map.done
}
function cancel(id) { orderStore.cancel(id); toast.show('已取消订单') }
function receive(id) { orderStore.confirmReceive(id); toast.show('已确认收货') }
</script>

<style scoped>
.orders { background: var(--color-bg); padding-bottom: 20px; }
.orders__tabs { display: flex; position: sticky; top: var(--nav-height); background: var(--color-bg-card); z-index: 10; border-bottom: 1px solid var(--color-border); }
.orders__tab { flex: 1; text-align: center; padding: 14px 0; font-size: var(--font-size-body); color: var(--color-text-secondary); position: relative; }
.orders__tab--active { color: var(--color-primary-dark); font-weight: var(--font-weight-bold); }
.orders__tab--active::after { content: ''; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 28px; height: 3px; border-radius: 2px; background: var(--color-primary); }
.orders__list { padding: var(--space-3); }
.ocard { background: var(--color-bg-card); border-radius: var(--radius-card); box-shadow: var(--shadow-card); padding: var(--space-4); margin-bottom: var(--space-3); }
.ocard__head { display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-2); }
.ocard__id { font-size: var(--font-size-sm); color: var(--color-text-muted); }
.ocard__items { border-bottom: 1px solid var(--color-border); padding-bottom: var(--space-2); }
.ocard__item { display: flex; justify-content: space-between; font-size: var(--font-size-body); color: var(--color-text); padding: 4px 0; }
.ocard__spec { font-size: var(--font-size-sm); color: var(--color-text-muted); }
.ocard__qty { color: var(--color-text-secondary); }
.ocard__foot { display: flex; flex-direction: column; gap: 4px; padding: var(--space-2) 0; }
.ocard__addr { font-size: var(--font-size-sm); color: var(--color-text-muted); }
.ocard__amount { font-size: var(--font-size-body); color: var(--color-text-secondary); }
.ocard__amount b { color: var(--color-danger); font-size: var(--font-size-md); }
.ocard__actions { display: flex; justify-content: flex-end; gap: var(--space-3); border-top: 1px solid var(--color-border); padding-top: var(--space-3); }
</style>
