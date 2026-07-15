import { defineStore } from 'pinia'
import { load, save, genId } from '../data/db'

export const STATUS_TEXT = {
  pending_pay: '待付款',
  pending_ship: '待发货',
  pending_receive: '待收货',
  done: '已完成',
  cancelled: '已取消'
}

export const useOrderStore = defineStore('buyerOrder', {
  state: () => ({ orders: load('orders', []) }),
  getters: {
    countByStatus: (s) => (status) => s.orders.filter((o) => o.status === status).length,
    listByStatus: (s) => (status) =>
      status === 'all' ? [...s.orders].reverse() : s.orders.filter((o) => o.status === status).slice().reverse()
  },
  actions: {
    createOrder({ items, address, deliveryType, remark, deliveryFee = 0, discount = 0 }) {
      const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)
      const order = {
        id: genId(),
        items: items.map((i) => ({ productId: i.productId, name: i.name, spec: i.spec, price: i.price, qty: i.qty, subtotal: i.price * i.qty })),
        totalAmount: total,
        deliveryFee,
        discount,
        payAmount: Math.max(0, total + deliveryFee - discount),
        address: address.address,
        contactName: address.name,
        contactPhone: address.phone,
        deliveryType,
        remark: remark || '',
        status: 'pending_ship',
        createdAt: formatNow()
      }
      this.orders.push(order)
      this.persist()
      return order
    },
    cancel(id) {
      const o = this.orders.find((o) => o.id === id)
      if (o) { o.status = 'cancelled'; this.persist() }
    },
    confirmReceive(id) {
      const o = this.orders.find((o) => o.id === id)
      if (o) { o.status = 'done'; this.persist() }
    },
    persist() { save('orders', this.orders) }
  }
})

function formatNow() {
  const d = new Date()
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}
