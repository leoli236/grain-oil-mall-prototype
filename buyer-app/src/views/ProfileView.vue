<template>
  <div class="page page-no-tab profile">
    <!-- 用户头部 -->
    <div class="profile__header">
      <div class="profile__avatar">{{ initial }}</div>
      <div class="profile__info">
        <div class="profile__name">{{ user.profile.name }}</div>
        <div class="profile__phone">{{ user.profile.phone }}</div>
      </div>
    </div>

    <!-- 订单快捷 -->
    <div class="profile__orders card">
      <div class="profile__orders-title" @click="goOrders('all')">我的订单 <span class="profile__more">查看全部 ›</span></div>
      <div class="profile__orders-row">
        <div class="profile__order-item" @click="goOrders('pending_ship')">
          <div class="profile__order-num">{{ orderStore.countByStatus('pending_ship') }}</div>
          <div class="profile__order-label">待发货</div>
        </div>
        <div class="profile__order-item" @click="goOrders('pending_receive')">
          <div class="profile__order-num">{{ orderStore.countByStatus('pending_receive') }}</div>
          <div class="profile__order-label">待收货</div>
        </div>
        <div class="profile__order-item" @click="goOrders('done')">
          <div class="profile__order-num">{{ orderStore.countByStatus('done') }}</div>
          <div class="profile__order-label">已完成</div>
        </div>
        <div class="profile__order-item" @click="goOrders('cancelled')">
          <div class="profile__order-num">{{ orderStore.countByStatus('cancelled') }}</div>
          <div class="profile__order-label">已取消</div>
        </div>
      </div>
    </div>

    <!-- 功能列表 -->
    <div class="profile__list card">
      <div class="profile__row" @click="goOrders('all')">
        <span>📦 我的订单</span><span class="profile__arrow">›</span>
      </div>
      <div class="profile__row">
        <span>📍 收货地址</span>
        <span class="profile__addr">{{ user.address.name }} · {{ user.address.address }}</span>
      </div>
      <div class="profile__row" @click="callShop">
        <span>📞 联系老李粮油</span><span class="profile__addr">{{ catalog.shop.phone }}</span>
      </div>
      <div class="profile__row">
        <span>🕖 营业时间</span><span class="profile__addr">{{ catalog.shop.businessHours }}</span>
      </div>
    </div>

    <div class="profile__foot">老李粮油 · 县城街坊的粮仓<br/>本页面为小程序原型演示</div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/useUserStore'
import { useOrderStore } from '../store/useOrderStore'
import { useCatalogStore } from '../store/useCatalogStore'

const router = useRouter()
const user = useUserStore()
const orderStore = useOrderStore()
const catalog = useCatalogStore()

const initial = computed(() => (user.profile.name || '客').slice(0, 1))
function goOrders(status) { router.push('/orders?status=' + status) }
function callShop() { window.location.href = 'tel:' + catalog.shop.phone }
</script>

<style scoped>
.profile { background: var(--color-bg); }
.profile__header { display: flex; align-items: center; gap: var(--space-4); padding: var(--space-6) var(--space-4); background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%); color: #fff; }
.profile__avatar { width: 60px; height: 60px; border-radius: 50%; background: rgba(255,255,255,.25); display: flex; align-items: center; justify-content: center; font-size: 28px; font-weight: var(--font-weight-bold); }
.profile__name { font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); }
.profile__phone { font-size: var(--font-size-body); opacity: .9; margin-top: 2px; }
.profile__orders { margin: var(--space-3); }
.profile__orders-title { font-size: var(--font-size-body); font-weight: var(--font-weight-bold); color: var(--color-text); display: flex; justify-content: space-between; align-items: center; }
.profile__more { font-size: var(--font-size-sm); color: var(--color-text-muted); font-weight: var(--font-weight-normal); }
.profile__orders-row { display: flex; margin-top: var(--space-3); }
.profile__order-item { flex: 1; text-align: center; }
.profile__order-num { font-size: var(--font-size-lg); font-weight: var(--font-weight-bold); color: var(--color-primary-dark); }
.profile__order-label { font-size: var(--font-size-sm); color: var(--color-text-muted); margin-top: 2px; }
.profile__list { margin: var(--space-3); padding: 0 var(--space-4); }
.profile__row { display: flex; align-items: center; justify-content: space-between; padding: var(--space-4) 0; border-bottom: 1px solid var(--color-border); font-size: var(--font-size-body); color: var(--color-text); }
.profile__row:last-child { border-bottom: none; }
.profile__arrow { color: var(--color-text-muted); font-size: 20px; }
.profile__addr { font-size: var(--font-size-sm); color: var(--color-text-muted); max-width: 60%; text-align: right; }
.profile__foot { text-align: center; color: var(--color-text-muted); font-size: var(--font-size-sm); margin: var(--space-6) 0; line-height: 1.7; }
</style>
