<template>
  <view class="page profile">
    <view class="profile__header">
      <view class="profile__avatar">{{ initial }}</view>
      <view class="profile__info">
        <view class="profile__name">{{ displayName }}</view>
        <view class="profile__phone">{{ user.address.phone }}</view>
      </view>
    </view>

    <view class="profile__orders card">
      <view class="profile__orders-title" @click="goOrders('all')">我的订单 <text class="profile__more">查看全部 ›</text></view>
      <view class="profile__orders-row">
        <view class="profile__order-item" @click="goOrders('pending_ship')">
          <view class="profile__order-num">{{ orderStore.countByStatus('pending_ship') }}</view>
          <view class="profile__order-label">待发货</view>
        </view>
        <view class="profile__order-item" @click="goOrders('pending_receive')">
          <view class="profile__order-num">{{ orderStore.countByStatus('pending_receive') }}</view>
          <view class="profile__order-label">待收货</view>
        </view>
        <view class="profile__order-item" @click="goOrders('done')">
          <view class="profile__order-num">{{ orderStore.countByStatus('done') }}</view>
          <view class="profile__order-label">已完成</view>
        </view>
        <view class="profile__order-item" @click="goOrders('cancelled')">
          <view class="profile__order-num">{{ orderStore.countByStatus('cancelled') }}</view>
          <view class="profile__order-label">已取消</view>
        </view>
      </view>
    </view>

    <view class="profile__list card">
      <view class="profile__row" @click="goOrders('all')">
        <text>📦 我的订单</text><text class="profile__arrow">›</text>
      </view>
      <view class="profile__row">
        <text>📍 收货地址</text>
        <text class="profile__addr">{{ user.address.name }} · {{ user.address.address }}</text>
      </view>
      <view class="profile__row" @click="callShop">
        <text>📞 联系老李粮油</text><text class="profile__addr">{{ catalog.shop.phone }}</text>
      </view>
      <view class="profile__row">
        <text>🕖 营业时间</text><text class="profile__addr">{{ catalog.shop.businessHours }}</text>
      </view>
    </view>

    <view class="profile__foot">
      <view>老李粮油 · 县城街坊的粮仓</view>
      <view>本页面为小程序原型演示</view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { useUserStore } from '../../store/user'
import { useOrderStore } from '../../store/order'
import { useCatalogStore } from '../../store/catalog'

const user = useUserStore()
const orderStore = useOrderStore()
const catalog = useCatalogStore()

const displayName = computed(() => user.address.name || '街坊邻居')
const initial = computed(() => (displayName.value || '客').slice(0, 1))
function goOrders(status) { uni.navigateTo({ url: '/pages/orders/orders?status=' + status }) }
function callShop() { uni.makePhoneCall({ phoneNumber: catalog.shop.phone }) }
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
