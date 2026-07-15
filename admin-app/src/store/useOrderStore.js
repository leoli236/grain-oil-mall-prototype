import { defineStore } from 'pinia'
import { db } from '../data/db'

// 状态定义
export const ORDER_STATUS = {
  pending_pay: { key: 'pending_pay', label: '待付款', color: 'var(--color-warning)', bg: 'var(--color-warning-bg)' },
  pending_ship: { key: 'pending_ship', label: '待发货', color: 'var(--color-danger)', bg: 'var(--color-danger-bg)' },
  pending_receive: { key: 'pending_receive', label: '待收货', color: 'var(--color-info)', bg: 'var(--color-info-bg)' },
  done: { key: 'done', label: '已完成', color: 'var(--color-success)', bg: 'var(--color-success-bg)' },
  cancelled: { key: 'cancelled', label: '已取消', color: 'var(--color-text-muted)', bg: '#EFEAE2' }
}

export const useOrderStore = defineStore('order', {
  state: () => ({
    orders: db.getOrders()
  }),
  getters: {
    byStatus: (s) => (status) => {
      if (!status || status === 'all') return s.orders
      return s.orders.filter(o => o.status === status)
    },
    getById: (s) => (id) => s.orders.find(o => o.id === id),
    pendingShip: (s) => s.orders.filter(o => o.status === 'pending_ship'),
    todayOrders: (s) => s.orders.filter(o => o.createdAt.startsWith('2026-07-14')),
    todaySales: (s) => s.orders
      .filter(o => o.createdAt.startsWith('2026-07-14') && o.status !== 'cancelled' && o.status !== 'pending_pay')
      .reduce((sum, o) => sum + o.payAmount, 0),
    countByStatus: (s) => (status) => s.orders.filter(o => o.status === status).length
  },
  actions: {
    persist() {
      db.saveOrders(this.orders)
    },
    setStatus(id, status) {
      const o = this.orders.find(x => x.id === id)
      if (o) {
        o.status = status
        this.persist()
      }
    },
    confirmPay(id) { this.setStatus(id, 'pending_ship') },
    ship(id) { this.setStatus(id, 'pending_receive') },
    complete(id) { this.setStatus(id, 'done') },
    cancel(id) { this.setStatus(id, 'cancelled') }
  }
})
