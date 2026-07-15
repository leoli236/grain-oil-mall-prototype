import { defineStore } from 'pinia'
import { load, save } from '../data/db'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: load('cart', [])
  }),
  getters: {
    totalCount: (s) => s.items.reduce((n, i) => n + i.qty, 0),
    checkedItems: (s) => s.items.filter((i) => i.checked),
    totalPrice: (s) => s.checkedItems.reduce((sum, i) => sum + i.price * i.qty, 0),
    allChecked: (s) => s.items.length > 0 && s.items.every((i) => i.checked)
  },
  actions: {
    add(product, qty = 1) {
      const found = this.items.find((i) => i.productId === product.id)
      if (found) found.qty += qty
      else this.items.push({
        productId: product.id, name: product.name, spec: product.spec,
        unit: product.unit, price: product.price, qty, checked: true
      })
      this.persist()
    },
    setQty(id, qty) {
      const it = this.items.find((i) => i.productId === id)
      if (!it) return
      it.qty = Math.max(1, qty)
      this.persist()
    },
    remove(id) {
      this.items = this.items.filter((i) => i.productId !== id)
      this.persist()
    },
    toggle(id) {
      const it = this.items.find((i) => i.productId === id)
      if (it) { it.checked = !it.checked; this.persist() }
    },
    toggleAll(val) {
      this.items.forEach((i) => (i.checked = val))
      this.persist()
    },
    clear() { this.items = []; this.persist() },
    persist() { save('cart', this.items) }
  }
})
