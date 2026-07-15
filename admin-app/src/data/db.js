// localStorage 持久化数据层
// 首次访问用 seed 种子数据初始化，之后所有增删改查落地到 localStorage，刷新不丢
import { categories, products, orders, customers, store, salesTrend } from './seed'

const NS = 'laoli_grain_admin_v1'
const KEYS = {
  products: NS + ':products',
  orders: NS + ':orders',
  categories: NS + ':categories',
  customers: NS + ':customers',
  store: NS + ':store',
  salesTrend: NS + ':salesTrend',
  inited: NS + ':inited'
}

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw == null) return fallback
    return JSON.parse(raw)
  } catch (e) {
    return fallback
  }
}

function write(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val))
  } catch (e) {
    // ignore quota errors in prototype
  }
}

// 首次初始化种子数据
function ensureInit() {
  if (!localStorage.getItem(KEYS.inited)) {
    write(KEYS.products, products)
    write(KEYS.orders, orders)
    write(KEYS.categories, categories)
    write(KEYS.customers, customers)
    write(KEYS.store, store)
    write(KEYS.salesTrend, salesTrend)
    localStorage.setItem(KEYS.inited, '1')
  }
}
ensureInit()

export const db = {
  getProducts: () => read(KEYS.products, products),
  saveProducts: (v) => write(KEYS.products, v),
  getOrders: () => read(KEYS.orders, orders),
  saveOrders: (v) => write(KEYS.orders, v),
  getCategories: () => read(KEYS.categories, categories),
  saveCategories: (v) => write(KEYS.categories, v),
  getCustomers: () => read(KEYS.customers, customers),
  saveCustomers: (v) => write(KEYS.customers, v),
  getStore: () => read(KEYS.store, store),
  saveStore: (v) => write(KEYS.store, v),
  getSalesTrend: () => read(KEYS.salesTrend, salesTrend),
  // 重置为种子数据（设置页用）
  reset: () => {
    Object.values(KEYS).forEach(k => localStorage.removeItem(k))
    ensureInit()
  }
}
