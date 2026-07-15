// 持久化层：uni-app 版（使用 uni 存储 API 替代浏览器 localStorage）
import { products, categories, shop, defaultAddress } from './seed'

const KEYS = {
  products: 'gy_products',
  categories: 'gy_categories',
  orders: 'gy_orders',
  cart: 'gy_cart',
  address: 'gy_address',
  shop: 'gy_shop',
  user: 'gy_user'
}

function read(key, fallback) {
  try {
    const v = uni.getStorageSync(key)
    return v === '' || v === undefined || v === null ? fallback : v
  } catch (e) {
    return fallback
  }
}

function write(key, value) {
  try {
    uni.setStorageSync(key, value)
  } catch (e) {}
}

// 首次运行写入种子数据
function ensureSeed() {
  if (!read(KEYS.products, null)) write(KEYS.products, products)
  if (!read(KEYS.categories, null)) write(KEYS.categories, categories)
  if (!read(KEYS.shop, null)) write(KEYS.shop, shop)
  if (!read(KEYS.address, null)) write(KEYS.address, defaultAddress)
  if (!read(KEYS.orders, null)) write(KEYS.orders, [])
  if (!read(KEYS.cart, null)) write(KEYS.cart, [])
}

export const db = {
  ensureSeed,
  KEYS,
  getProducts: () => read(KEYS.products, products),
  setProducts: (v) => write(KEYS.products, v),
  getCategories: () => read(KEYS.categories, categories),
  setCategories: (v) => write(KEYS.categories, v),
  getOrders: () => read(KEYS.orders, []),
  setOrders: (v) => write(KEYS.orders, v),
  getCart: () => read(KEYS.cart, []),
  setCart: (v) => write(KEYS.cart, v),
  getAddress: () => read(KEYS.address, defaultAddress),
  setAddress: (v) => write(KEYS.address, v),
  getShop: () => read(KEYS.shop, shop),
  setShop: (v) => write(KEYS.shop, v),
  getUser: () => read(KEYS.user, null),
  setUser: (v) => write(KEYS.user, v),
  resetAll() {
    write(KEYS.products, products)
    write(KEYS.categories, categories)
    write(KEYS.orders, [])
    write(KEYS.cart, [])
    write(KEYS.address, defaultAddress)
    write(KEYS.shop, shop)
  }
}
