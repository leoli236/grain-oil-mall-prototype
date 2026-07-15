import { defineStore } from 'pinia'
import { db } from '../data/db'

export const useUserStore = defineStore('user', {
  state: () => ({
    address: db.getAddress(),
    user: db.getUser()
  }),
  actions: {
    saveAddress(addr) {
      this.address = { ...addr }
      db.setAddress(this.address)
    },
    setUser(u) {
      this.user = u
      db.setUser(u)
    }
  }
})
