<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useOrderStore, ORDER_STATUS } from '../store/useOrderStore'
import { useAppStore } from '../store/useAppStore'
import NavBar from '../components/NavBar.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'

const route = useRoute()
const router = useRouter()
const orderStore = useOrderStore()
const app = useAppStore()

const order = computed(() => orderStore.getById(route.params.id))
function statusMeta(k) { return ORDER_STATUS[k] || {} }

const showCancel = ref(false)

function confirmPay() { orderStore.confirmPay(order.value.id); app.toast('已确认收款') }
function ship() { orderStore.ship(order.value.id); app.toast('已发货') }
function complete() { orderStore.complete(order.value.id); app.toast('订单已完成') }
function doCancel() {
  orderStore.cancel(order.value.id)
  app.toast('订单已取消')
  showCancel.value = false
}
function callCustomer() { app.toast('拨号：' + order.value.phone, 'info') }
</script>

<template>
  <div class="page page-no-tab" v-if="order">
    <NavBar title="订单详情" back />

    <div class="page-scroll">
      <!-- 状态条 -->
      <div class="status-bar" :style="{ background: statusMeta(order.status).bg }">
        <span class="status-bar__dot" :style="{ background: statusMeta(order.status).color }"></span>
        <span class="status-bar__text" :style="{ color: statusMeta(order.status).color }">
          {{ statusMeta(order.status).label }}
        </span>
      </div>

      <!-- 客户信息 -->
      <div class="card mt-3">
        <div class="flex-between">
          <div>
            <div class="cust__name">{{ order.customerName }}</div>
            <div class="txt-sec cust__phone">{{ order.phone }}</div>
          </div>
          <button class="btn btn--sm btn--ghost" @click="callCustomer">📞 联系</button>
        </div>
        <div class="cust__addr">
          <span class="cust__tag">{{ order.deliveryType }}</span>
          {{ order.address }}
        </div>
        <div class="txt-sec cust__time">期望时间：{{ order.expectTime }}</div>
        <div v-if="order.remark" class="cust__remark">备注：{{ order.remark }}</div>
      </div>

      <!-- 商品明细 -->
      <div class="card mt-3">
        <div class="section-title" style="margin:0 0 12px">商品明细</div>
        <div v-for="(it, i) in order.items" :key="i" class="oi">
          <div class="oi__name">{{ it.name }}<span class="txt-sec oi__spec">{{ it.spec }}</span></div>
          <div class="oi__right">
            <span class="txt-sec">¥{{ it.price }} × {{ it.qty }}</span>
            <span class="oi__sub">¥{{ it.subtotal.toFixed(2) }}</span>
          </div>
        </div>

        <div class="oi-sum">
          <div class="flex-between"><span class="txt-sec">商品合计</span><span>¥{{ order.totalAmount.toFixed(2) }}</span></div>
          <div class="flex-between"><span class="txt-sec">配送费</span><span>¥{{ order.deliveryFee.toFixed(2) }}</span></div>
          <div class="flex-between" v-if="order.discount"><span class="txt-sec">优惠</span><span class="txt-price">-¥{{ order.discount.toFixed(2) }}</span></div>
          <div class="flex-between oi-total">
            <span>实付金额</span>
            <span class="txt-price" style="font-size:26px">¥{{ order.payAmount.toFixed(2) }}</span>
          </div>
        </div>
      </div>

      <!-- 订单信息 -->
      <div class="card mt-3">
        <div class="flex-between meta"><span class="txt-sec">订单编号</span><span>{{ order.id }}</span></div>
        <div class="flex-between meta"><span class="txt-sec">下单时间</span><span>{{ order.createdAt }}</span></div>
      </div>
    </div>

    <!-- 底部操作栏 -->
    <div class="action-bar" v-if="['pending_pay','pending_ship','pending_receive'].includes(order.status)">
      <button
        v-if="order.status !== 'pending_receive'"
        class="btn btn--outline action-bar__cancel"
        @click="showCancel = true"
      >取消订单</button>
      <button v-if="order.status === 'pending_pay'" class="btn btn--primary action-bar__main" @click="confirmPay">确认收款</button>
      <button v-if="order.status === 'pending_ship'" class="btn btn--primary action-bar__main" @click="ship">立即发货</button>
      <button v-if="order.status === 'pending_receive'" class="btn btn--primary action-bar__main" @click="complete">确认完成</button>
    </div>

    <ConfirmDialog
      :show="showCancel"
      title="取消订单"
      message="确定取消这笔订单吗？取消后不可恢复。"
      confirm-text="取消订单"
      danger
      @confirm="doCancel"
      @cancel="showCancel = false"
    />
  </div>

  <div v-else class="empty" style="padding-top:120px">
    <div class="empty__icon">🔍</div>
    <div class="empty__text">订单不存在</div>
  </div>
</template>

<style scoped>
.status-bar {
  display: flex; align-items: center; gap: 10px;
  padding: var(--space-4);
  border-radius: var(--radius-card);
}
.status-bar__dot { width: 12px; height: 12px; border-radius: 50%; }
.status-bar__text { font-size: var(--font-size-title); font-weight: var(--font-weight-bold); }

.cust__name { font-size: var(--font-size-title); font-weight: var(--font-weight-bold); }
.cust__phone { font-size: var(--font-size-sm); margin-top: 3px; }
.cust__addr { margin-top: var(--space-3); font-size: var(--font-size-body); line-height: 1.5; }
.cust__tag {
  display: inline-block;
  background: var(--color-primary-soft);
  color: var(--color-primary-active);
  font-size: var(--font-size-sm);
  padding: 2px 10px;
  border-radius: var(--radius-sm);
  margin-right: 8px;
  font-weight: var(--font-weight-bold);
}
.cust__time { font-size: var(--font-size-sm); margin-top: var(--space-2); }
.cust__remark {
  margin-top: var(--space-3);
  padding: 10px var(--space-3);
  background: var(--color-warning-soft);
  color: var(--color-warning);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
}

.oi { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--color-divider); }
.oi__name { font-size: var(--font-size-body); font-weight: var(--font-weight-medium); }
.oi__spec { font-size: var(--font-size-sm); margin-left: 8px; }
.oi__right { text-align: right; }
.oi__sub { display: block; font-weight: var(--font-weight-bold); margin-top: 2px; }

.oi-sum { margin-top: var(--space-3); }
.oi-sum > div { margin-bottom: 8px; font-size: var(--font-size-body); }
.oi-total { margin-top: var(--space-3); padding-top: var(--space-3); border-top: 1px dashed var(--color-border); align-items: center; }
.oi-total > span:first-child { font-size: var(--font-size-body-lg); font-weight: var(--font-weight-bold); }

.meta { padding: 6px 0; font-size: var(--font-size-body); }

.action-bar {
  position: fixed;
  left: 50%; transform: translateX(-50%);
  bottom: 0;
  width: 100%; max-width: var(--content-max-width);
  display: flex; gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  padding-bottom: calc(var(--space-3) + env(safe-area-inset-bottom, 0px));
  background: var(--color-surface);
  box-shadow: var(--shadow-float);
}
.action-bar__cancel { flex: 1; color: var(--color-danger); }
.action-bar__main { flex: 2; height: var(--btn-height-lg); font-size: var(--font-size-body-lg); }
</style>
