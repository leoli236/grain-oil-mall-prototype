// 种子数据：基于父母店里真实的 40 项粮油商品
// 分类：大米 / 面粉 / 糯米江米 / 小米杂粮 / 面条挂面 / 食用油

export const categories = [
  { id: 'rice', name: '大米', short: '米', color: 'var(--cat-rice)', sort: 1 },
  { id: 'flour', name: '面粉', short: '面', color: 'var(--cat-flour)', sort: 2 },
  { id: 'oil', name: '食用油', short: '油', color: 'var(--cat-oil)', sort: 3 },
  { id: 'grain', name: '小米杂粮', short: '粮', color: 'var(--cat-grain)', sort: 4 },
  { id: 'glutinous', name: '糯米江米', short: '糯', color: 'var(--cat-season)', sort: 5 },
  { id: 'noodle', name: '面条挂面', short: '条', color: 'var(--cat-noodle)', sort: 6 }
]

// status: on 上架 / off 下架
let seq = 0
const P = (name, categoryId, spec, unit, costPrice, price, stock, sales, status = 'on') => ({
  id: 'P' + String(++seq).padStart(3, '0'),
  name, categoryId, spec, unit, costPrice, price, stock, sales, status,
  image: '', desc: '', lowStockThreshold: 5
})

export const products = [
  // 大米类
  P('小町米', 'rice', '10kg/袋', '袋', 42, 55.9, 8, 36),
  P('欧氏大米', 'rice', '10kg/袋', '袋', 38, 49.9, 3, 21),
  P('王田皋大米', 'rice', '10kg/袋', '袋', 40, 52, 12, 58),
  P('九台大米', 'rice', '20斤/袋', '袋', 46, 59.9, 4, 44),
  P('玉田皋大细长粒', 'rice', '10kg/袋', '袋', 48, 62, 10, 30),
  P('九台长粒香', 'rice', '10kg/袋', '袋', 50, 65, 2, 27),
  P('东北清香米', 'rice', '10kg/袋', '袋', 44, 56.9, 7, 40),
  P('廉旺大米', 'rice', '20斤/袋', '袋', 39, 49.9, 9, 52),
  P('玉田皋大米', 'rice', '20斤/袋', '袋', 45, 58, 5, 33),
  P('廉旺大米(小袋)', 'rice', '5kg/袋', '袋', 22, 29.9, 5, 25),
  P('臻品八星', 'rice', '10kg/袋', '袋', 52, 68, 2, 12, 'off'),

  // 面粉类
  P('天山白面', 'flour', '20斤/袋', '袋', 32, 42, 6, 48),
  P('无添加白面(大袋)', 'flour', '50斤/袋', '袋', 68, 89, 4, 30),
  P('无添加白面', 'flour', '20斤/袋', '袋', 30, 39.9, 8, 26),
  P('鲜面王', 'flour', '5kg/袋', '袋', 24, 32, 13, 61),
  P('庭好20°粉', 'flour', '5kg/袋', '袋', 26, 34.9, 9, 22),
  P('天山特精粉', 'flour', '5kg/袋', '袋', 28, 36.9, 10, 55),
  P('新疆精粉', 'flour', '5kg/袋', '袋', 27, 35, 4, 18),
  P('天山雪花粉', 'flour', '5kg/袋', '袋', 29, 38, 9, 44),
  P('白面', 'flour', '10斤/袋', '袋', 16, 21.9, 3, 20),
  P('亿福高筋雪花粉', 'flour', '麦芯/20斤', '袋', 34, 45, 5, 15),
  P('天山姆妈雪花粉', 'flour', '1kg/袋', '袋', 7, 9.9, 20, 66),

  // 食用油
  P('葵花油', 'oil', '10斤/桶', '桶', 88, 109, 6, 42),
  P('鲁花花生油', 'oil', '5L/桶', '桶', 128, 158, 4, 19),
  P('大豆油', 'oil', '5L/桶', '桶', 55, 69.9, 8, 37),
  P('葵花油(小瓶)', 'oil', '1.8L/瓶', '瓶', 32, 39.9, 3, 28),

  // 小米杂粮
  P('小米', 'grain', '9斤/袋', '袋', 28, 36, 1, 24),
  P('小米(小袋)', 'grain', '5斤/袋', '袋', 16, 21.9, 5, 30),
  P('小米(大袋)', 'grain', '10斤/袋', '袋', 31, 39.9, 4, 33),
  P('荞麦粉', 'grain', '5kg/袋', '袋', 26, 34, 5, 12),
  P('荞麦粉(小袋)', 'grain', '2.5kg/袋', '袋', 14, 18.9, 6, 16),
  P('雪花筱面(莜面)', 'grain', '2.5kg/袋', '袋', 18, 24, 4, 9),

  // 糯米江米
  P('江米(糯米)', 'glutinous', '大袋', '袋', 42, 55, 2, 14),
  P('糯米粉', 'glutinous', '2斤/袋', '袋', 6, 8.9, 6, 38),

  // 面条挂面
  P('挂面', 'noodle', '500克/把', '把', 3, 4.9, 40, 88),
  P('挂面(大把)', 'noodle', '750克/把', '把', 4.2, 6.5, 30, 52),
  P('宽桂面', 'noodle', '80克/袋', '袋', 1.2, 2, 60, 40),
  P('冷面', 'noodle', '大包', '包', 8, 12, 4, 22),
  P('刀削面', 'noodle', '份', '份', 3.5, 5.5, 14, 31),
  P('中裕麦芯挂面', 'noodle', '900克/把', '把', 5, 7.9, 12, 26)
]

// 客户
export const customers = [
  { id: 'C001', name: '王秀兰', phone: '13803150001', address: '县城建设路 12 号院 3 单元 501', orderCount: 8, totalSpent: 486, lastOrderAt: '2026-07-13' },
  { id: 'C002', name: '张建国', phone: '13803150002', address: '幸福小区 6 号楼 2 单元 302', orderCount: 5, totalSpent: 312, lastOrderAt: '2026-07-14' },
  { id: 'C003', name: '李桂芳', phone: '13803150003', address: '文化街 88 号', orderCount: 12, totalSpent: 728, lastOrderAt: '2026-07-14' },
  { id: 'C004', name: '赵刚', phone: '13803150004', address: '滨河花园 A 区 9-1-802', orderCount: 3, totalSpent: 168, lastOrderAt: '2026-07-12' },
  { id: 'C005', name: '孙丽', phone: '13803150005', address: '老城区西大街 45 号', orderCount: 6, totalSpent: 395, lastOrderAt: '2026-07-14' }
]

// 生成订单
const today = '2026-07-14'
const yest = '2026-07-13'
export const orders = [
  {
    id: 'DD20260714003', customerId: 'C003', customerName: '李桂芳', phone: '13803150003',
    address: '文化街 88 号', deliveryType: '配送', expectTime: '今天 17:00 前',
    items: [
      { productId: 'P003', name: '王田皋大米', spec: '10kg/袋', price: 52, qty: 1, subtotal: 52 },
      { productId: 'P023', name: '葵花油', spec: '10斤/桶', price: 109, qty: 1, subtotal: 109 }
    ],
    totalAmount: 161, deliveryFee: 0, discount: 10, payAmount: 151,
    status: 'pending_ship', createdAt: today + ' 09:12', remark: '放门口即可'
  },
  {
    id: 'DD20260714002', customerId: 'C002', customerName: '张建国', phone: '13803150002',
    address: '幸福小区 6 号楼 2 单元 302', deliveryType: '配送', expectTime: '今天 18:00 前',
    items: [
      { productId: 'P001', name: '小町米', spec: '10kg/袋', price: 55.9, qty: 2, subtotal: 111.8 }
    ],
    totalAmount: 111.8, deliveryFee: 3, discount: 0, payAmount: 114.8,
    status: 'pending_ship', createdAt: today + ' 10:45', remark: ''
  },
  {
    id: 'DD20260714005', customerId: 'C005', customerName: '孙丽', phone: '13803150005',
    address: '老城区西大街 45 号', deliveryType: '自提', expectTime: '今天到店自提',
    items: [
      { productId: 'P034', name: '挂面', spec: '500克/把', price: 4.9, qty: 5, subtotal: 24.5 },
      { productId: 'P033', name: '糯米粉', spec: '2斤/袋', price: 8.9, qty: 2, subtotal: 17.8 }
    ],
    totalAmount: 42.3, deliveryFee: 0, discount: 0, payAmount: 42.3,
    status: 'pending_pay', createdAt: today + ' 11:20', remark: ''
  },
  {
    id: 'DD20260714001', customerId: 'C001', customerName: '王秀兰', phone: '13803150001',
    address: '县城建设路 12 号院 3 单元 501', deliveryType: '配送', expectTime: '今天 16:00 前',
    items: [
      { productId: 'P008', name: '廉旺大米', spec: '20斤/袋', price: 49.9, qty: 1, subtotal: 49.9 },
      { productId: 'P027', name: '小米', spec: '9斤/袋', price: 36, qty: 1, subtotal: 36 }
    ],
    totalAmount: 85.9, deliveryFee: 0, discount: 5, payAmount: 80.9,
    status: 'pending_receive', createdAt: today + ' 08:30', remark: '上午送'
  },
  {
    id: 'DD20260713004', customerId: 'C004', customerName: '赵刚', phone: '13803150004',
    address: '滨河花园 A 区 9-1-802', deliveryType: '配送', expectTime: '昨天已送达',
    items: [
      { productId: 'P025', name: '大豆油', spec: '5L/桶', price: 69.9, qty: 1, subtotal: 69.9 }
    ],
    totalAmount: 69.9, deliveryFee: 3, discount: 0, payAmount: 72.9,
    status: 'done', createdAt: yest + ' 15:10', remark: ''
  },
  {
    id: 'DD20260713002', customerId: 'C003', customerName: '李桂芳', phone: '13803150003',
    address: '文化街 88 号', deliveryType: '配送', expectTime: '昨天已送达',
    items: [
      { productId: 'P017', name: '天山特精粉', spec: '5kg/袋', price: 36.9, qty: 2, subtotal: 73.8 }
    ],
    totalAmount: 73.8, deliveryFee: 0, discount: 0, payAmount: 73.8,
    status: 'done', createdAt: yest + ' 16:40', remark: ''
  },
  {
    id: 'DD20260713001', customerId: 'C002', customerName: '张建国', phone: '13803150002',
    address: '幸福小区 6 号楼 2 单元 302', deliveryType: '自提', expectTime: '昨天已自提',
    items: [
      { productId: 'P037', name: '宽桂面', spec: '80克/袋', price: 2, qty: 3, subtotal: 6 }
    ],
    totalAmount: 6, deliveryFee: 0, discount: 0, payAmount: 6,
    status: 'cancelled', createdAt: yest + ' 12:00', remark: '客户取消'
  }
]

// 店铺设置
export const store = {
  name: '老李粮油',
  slogan: '街坊粮油 · 实在称心',
  owner: '老李',
  phone: '13803150000',
  notice: '新米上市，满 50 减 10！3 公里内免费配送。',
  businessHours: '07:00 - 20:00',
  deliveryRange: 3,
  minOrder: 20,
  deliveryFee: 3,
  selfPickAddr: '县城建设路 66 号（老李粮油门市）',
  voiceNotify: true
}

// 近 7 天销售趋势（用于统计页）
export const salesTrend = [
  { date: '07-08', amount: 320, orders: 6 },
  { date: '07-09', amount: 458, orders: 9 },
  { date: '07-10', amount: 396, orders: 7 },
  { date: '07-11', amount: 612, orders: 12 },
  { date: '07-12', amount: 528, orders: 10 },
  { date: '07-13', amount: 486, orders: 9 },
  { date: '07-14', amount: 389, orders: 8 }
]
