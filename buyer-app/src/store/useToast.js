import { defineStore } from 'pinia'

let tid = null
export const useToast = defineStore('toast', {
  state: () => ({ visible: false, text: '' }),
  actions: {
    show(text, duration = 1600) {
      this.text = text
      this.visible = true
      clearTimeout(tid)
      tid = setTimeout(() => { this.visible = false }, duration)
    }
  }
})
