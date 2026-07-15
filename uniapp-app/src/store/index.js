// 应用启动时统一初始化 store 与种子数据
import { db } from '../data/db'
import { useCatalogStore } from './catalog'
import { useCartStore } from './cart'
import { useOrderStore } from './order'
import { useUserStore } from './user'

export function initStores() {
  db.ensureSeed()
  useCatalogStore()
  useCartStore()
  useOrderStore()
  useUserStore()
}

// 全局轻提示封装（替代 H5 的 Toast 组件）
export function toast(title, icon = 'none') {
  uni.showToast({ title, icon, duration: 1500 })
}
