<template>
  <view class="page checkout">
    <view v-if="items.length === 0" class="empty">
      <view class="empty__icon">📭</view>
      <view class="empty__text">没有可结算的商品</view>
      <view class="btn btn--primary mt-3" @click="goCart">返回购物车</view>
    </view>

    <template v-else>
      <view class="card address">
        <view class="address__head">
          <text class="address__name">{{ user.address.name }}</text>
          <text class="address__phone">{{ user.address.phone }}</text>
        </view>
        <view class="address__line">📍 {{ user.address.address }}</view>
      </view>

      <view class="card">
        <view class="field__label">配送方式</view>
        <view class="chips">
          <view class="chip" :class="{ 'chip--active': method === '配送' }" @click="method = '配送'">🛵 送货上门</view>
          <view class="chip" :class="{ 'chip--active': method === '自提' }" @click="method = '自提'">🏪 到店自提</view>
        </view>
        <view v-if="method === '自提'" class="checkout__tip">自提地址：{{ catalog.shop.selfPickAddr }}</view>
      </view>

      <view class="card">
        <view v-for="it in items" :key="it.productId" class="checkout__item">
          <text class="checkout__name">{{ it.name }}</text>
          <text class="checkout__qty">x{{ it.qty }}</text>
          <text class="checkout__sub">¥{{ (it.price * it.qty).toFixed(2) }}</text>
        </view>
      </view>

      <view class="card">
        <view class="field__label">订单备注</view>
        <textarea v-model="remark" class="textarea" placeholder="如需放门口、电话联系等，可在此说明" />
      </view>

      <view class="checkout__bar">
        <view class="checkout__sum">
          合计 <text class="checkout__sum-num">¥{{ total.toFixed(2) }}</text>
          <text class="checkout__fee" v-if="fee > 0">（含运费 ¥{{ fee }}）</text>
        </view>
        <view class="checkout__submit" @click="submit">提交订单</view>
      </view>
    </template>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCartStore } from '../../store/cart'
import { useCatalogStore } from '../../store/catalog'
import { useOrderStore } from '../../store/order'
import { useUserStore } from '../../store/user'
import { toast } from '../../store/index'

const cart = useCartStore()
const catalog = useCatalogStore()
const orderStore = useOrderStore()
const user = useUserStore()

const items = computed(() => cart.checkedItems)
const method = ref('配送')
const remark = ref('')
const fee = computed(() => (method.value === '配送' ? (total.value >= 50 ? 0 : catalog.shop.deliveryFee) : 0))
const total = computed(() => items.value.reduce((s, i) => s + i.price * i.qty, 0) + fee.value)

function goCart() { uni.navigateBack() }
function submit() {
  const order = orderStore.createOrder({
    items: items.value.map((i) => ({ productId: i.productId, name: i.name, spec: i.spec, price: i.price, qty: i.qty })),
    address: user.address,
    deliveryType: method.value,
    remark: remark.value,
    deliveryFee: fee.value,
    discount: 0
  })
  items.value.forEach((i) => cart.remove(i.productId))
  toast('下单成功！')
  uni.redirectTo({ url: '/pages/orders/orders?status=pending_ship' })
}
</script>

<style scoped>
.checkout { background: var(--color-bg); padding-bottom: 80px; }
.checkout .card { margin: var(--space-3); }
.address__head { display: flex; align-items: baseline; gap: var(--space-3); margin-bottom: 6px; }
.address__name { font-size: var(--font-size-lg); font-weight: var(--font-weight-bold); color: var(--color-text); }
.address__phone { font-size: var(--font-size-body); color: var(--color-text-secondary); }
.address__line { font-size: var(--font-size-body); color: var(--color-text-secondary); }
.checkout__tip { margin-top: var(--space-2); font-size: var(--font-size-sm); color: var(--color-primary-dark); }
.checkout__item { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-2) 0; border-bottom: 1px solid var(--color-border); }
.checkout__item:last-child { border-bottom: none; }
.checkout__name { flex: 1; font-size: var(--font-size-body); color: var(--color-text); }
.checkout__qty { font-size: var(--font-size-body); color: var(--color-text-muted); }
.checkout__sub { font-size: var(--font-size-body); color: var(--color-danger); font-weight: var(--font-weight-bold); }
.checkout__bar { position: fixed; left: 0; right: 0; bottom: 0; display: flex; align-items: center; gap: var(--space-3); padding: var(--space-3) var(--space-4); background: var(--color-bg-card); box-shadow: 0 -2px 12px rgba(42,31,20,.06); padding-bottom: calc(var(--space-3) + env(safe-area-inset-bottom,0px)); }
.checkout__sum { flex: 1; font-size: var(--font-size-body); color: var(--color-text-secondary); }
.checkout__sum-num { color: var(--color-danger); font-size: var(--font-size-lg); font-weight: var(--font-weight-bold); }
.checkout__fee { font-size: var(--font-size-sm); color: var(--color-text-muted); }
.checkout__submit { height: 46px; padding: 0 var(--space-6); border-radius: var(--radius-md); background: var(--color-primary); color: #fff; font-size: var(--font-size-md); font-weight: var(--font-weight-bold); display: flex; align-items: center; justify-content: center; }
</style>
