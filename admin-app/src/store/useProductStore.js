import { defineStore } from 'pinia'
import { db } from '../data/db'

export const useProductStore = defineStore('product', {
  state: () => ({
    products: db.getProducts(),
    categories: db.getCategories()
  }),
  getters: {
    categoryMap: (s) => Object.fromEntries(s.categories.map(c => [c.id, c])),
    onSaleCount: (s) => s.products.filter(p => p.status === 'on').length,
    offSaleCount: (s) => s.products.filter(p => p.status === 'off').length,
    lowStockList: (s) => s.products.filter(p => p.stock > 0 && p.stock <= p.lowStockThreshold),
    outStockList: (s) => s.products.filter(p => p.stock <= 0),
    getById: (s) => (id) => s.products.find(p => p.id === id)
  },
  actions: {
    persist() {
      db.saveProducts(this.products)
    },
    toggleStatus(id) {
      const p = this.products.find(x => x.id === id)
      if (p) {
        p.status = p.status === 'on' ? 'off' : 'on'
        this.persist()
      }
    },
    updatePrice(id, price) {
      const p = this.products.find(x => x.id === id)
      if (p) {
        p.price = Number(price)
        this.persist()
      }
    },
    addStock(id, delta) {
      const p = this.products.find(x => x.id === id)
      if (p) {
        p.stock = Math.max(0, p.stock + Number(delta))
        this.persist()
      }
    },
    setStock(id, val) {
      const p = this.products.find(x => x.id === id)
      if (p) {
        p.stock = Math.max(0, Number(val))
        this.persist()
      }
    },
    saveProduct(data) {
      if (data.id) {
        const idx = this.products.findIndex(x => x.id === data.id)
        if (idx > -1) this.products[idx] = { ...this.products[idx], ...data }
      } else {
        const maxNum = this.products.reduce((m, p) => {
          const n = parseInt(String(p.id).replace(/\D/g, ''), 10) || 0
          return Math.max(m, n)
        }, 0)
        const id = 'P' + String(maxNum + 1).padStart(3, '0')
        this.products.unshift({
          id, sales: 0, image: '', desc: '', lowStockThreshold: 5,
          ...data
        })
      }
      this.persist()
    },
    removeProduct(id) {
      this.products = this.products.filter(x => x.id !== id)
      this.persist()
    }
  }
})
