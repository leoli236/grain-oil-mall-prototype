import { defineStore } from 'pinia'
import { categories, products as seedProducts, shop as seedShop } from '../data/seed'
import { load, save } from '../data/db'

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    categories,
    products: load('products', seedProducts),
    shop: load('shop', seedShop)
  }),
  getters: {
    onSale: (s) => s.products.filter((p) => p.stock > 0),
    hot: (s) => [...s.products].sort((a, b) => b.sales - a.sales).slice(0, 8),
    categoryById: (s) => (id) => s.categories.find((c) => c.id === id),
    productById: (s) => (id) => s.products.find((p) => p.id === id),
    byCategory: (s) => (cid) => s.products.filter((p) => p.categoryId === cid)
  },
  actions: {
    search(keyword) {
      const k = (keyword || '').trim().toLowerCase()
      if (!k) return []
      return this.products.filter(
        (p) => p.name.toLowerCase().includes(k) || p.spec.toLowerCase().includes(k)
      )
    },
    persist() { save('products', this.products); save('shop', this.shop) }
  }
})
