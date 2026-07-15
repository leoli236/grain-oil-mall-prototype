import { defineStore } from 'pinia'
import { db } from '../data/db'

let toastSeq = 0

export const useAppStore = defineStore('app', {
  state: () => ({
    store: db.getStore(),
    toasts: []
  }),
  actions: {
    saveStore(s) {
      this.store = { ...this.store, ...s }
      db.saveStore(this.store)
    },
    toast(msg, type = 'success') {
      const id = ++toastSeq
      this.toasts.push({ id, msg, type })
      setTimeout(() => {
        this.toasts = this.toasts.filter(t => t.id !== id)
      }, 2000)
    }
  }
})
