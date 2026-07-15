import { defineStore } from 'pinia'
import { defaultAddress } from '../data/seed'
import { load, save } from '../data/db'

export const useUserStore = defineStore('user', {
  state: () => ({
    profile: load('profile', { name: '王秀兰', phone: '13803150001' }),
    address: load('address', defaultAddress)
  }),
  actions: {
    setAddress(addr) { this.address = { ...addr }; save('address', this.address) },
    setProfile(p) { this.profile = { ...p }; save('profile', this.profile) }
  }
})
