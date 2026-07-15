# 县城粮油门市店 · 商家端后台管理系统 PRD

> 文档版本：v1.0
> 编写日期：2026-07-14
> 适用对象：前端开发（Vue3 + Vite + Pinia + Vue Router，localStorage Mock）
> 关联文档：`../商品分类整理.md`（真实商品清单与归一化结果）

---

## 1. 文档概述

### 1.1 产品定位

本系统是**县城粮油门市店的商家端后台**，是线下街坊粮油店在手机上的经营延伸（O2O）。它不是大电商平台，核心价值是：

- **复购**：街坊邻居每月固定来买米面油，系统帮助记住谁买过、库存还剩多少。
- **信任**：价格透明、规格清楚，父母和老客户之间靠熟脸和口碑做生意。
- **便捷**：父母随时掏出手机就能管店——看今天卖了多少、哪样货快没了、谁下了单。
- **价格透明**：粮油是民生商品，同一类米价差小，系统统一展示规格/单位/价格，避免口头报价的混乱。

### 1.2 目标用户画像

| 维度 | 说明 |
|---|---|
| 身份 | 县城粮油门市店主，一对夫妻，约 50+ 岁 |
| 设备 | 安卓/苹果手机为主，竖屏操作，基本不用电脑 |
| 操作习惯 | 手指操作偏大、视力一般、怕点错；不习惯层层菜单；认字但不擅长专业术语 |
| 痛点 | 记不住库存、算不清一天卖了多少、怕漏看新订单、改价靠脑记容易错 |
| 期望 | 大字、大按钮、步骤少、有提醒（颜色/语音）、出错有确认 |

**关键结论**：本系统 100% 为移动端 Web（竖屏 H5），不做 PC 后台、不做复杂权限、不做多角色 RBAC。单店主/店员即可使用。

### 1.3 设计原则（贯穿全文，开发必须落地）

1. **大字号**：正文 ≥ 16px，关键数字/价格 ≥ 22px，标题 ≥ 20px。
2. **少层级**：功能入口不超过 3 层；底部 Tab 直达核心模块。
3. **防误触**：主操作按钮高度 ≥ 48px；危险操作（删除/下架/改价）必须二次确认 + 红/橙色警示。
4. **颜色预警**：低库存、待处理订单用橙/红高亮；正常状态用绿/灰。
5. **可语音辅助**：新订单到达时用浏览器语音播报（Web Speech API）念出「有新订单，请及时处理」；后续可扩展为价格/数量朗读。
6. **卡片式布局**：每屏信息以卡片为单位，一屏一事，不堆砌表格。

---

## 2. 功能模块总览

| 序号 | 模块 | 优先级 | 说明 | 是否进 MVP |
|---|---|---|---|---|
| M1 | 登录 | P0 | 简单手机号/验证码或固定口令登录，记住登录态 | 是 |
| M2 | 首页工作台 | P0 | 经营概览卡片 + 快捷入口 | 是 |
| M3 | 商品管理 | P0 | 商品列表、增删改、上下架、改价、分类筛选 | 是 |
| M4 | 库存管理 | P0 | 基于商品的库存展示、低库存预警、入库/出库调整 | 是 |
| M5 | 订单管理 | P0 | 订单列表（按状态）、详情、状态流转 | 是 |
| M6 | 数据统计 | P1 | 今日/近7天销售、订单趋势、热销排行、分类占比 | 是（基础版） |
| M7 | 店铺设置 | P1 | 店名、自提/配送设置、语音播报开关、关于 | 是 |
| M8 | 客户管理 | P2 | 客户列表、复购提醒（后期） | 否 |
| M9 | 营销/优惠 | P2 | 满减、优惠券（后期） | 否 |

> 优先级定义：P0 = 必须有；P1 = 重要，MVP 基础版即可；P2 = 后续迭代。

---

## 3. 页面清单与信息架构

### 3.1 页面清单（共 11 个）

| 页面 ID | 页面名称 | 路由 | 所属模块 | 优先级 |
|---|---|---|---|---|
| P01 | 登录页 | `/login` | M1 | P0 |
| P02 | 工作台（首页） | `/` | M2 | P0 |
| P03 | 商品列表页 | `/goods` | M3 | P0 |
| P04 | 商品新增/编辑页 | `/goods/edit` | M3 | P0 |
| P05 | 库存管理页 | `/stock` | M4 | P0 |
| P06 | 订单列表页 | `/orders` | M5 | P0 |
| P07 | 订单详情页 | `/orders/detail` | M5 | P0 |
| P08 | 数据统计页 | `/stats` | M6 | P1 |
| P09 | 店铺设置页 | `/settings` | M7 | P1 |
| P10 | 我的（个人中心） | `/me` | M7 | P0 |
| P11 | 关于/帮助页 | `/about` | M7 | P2 |

### 3.2 信息架构（树状图）

```
底部 Tab 导航（4 个）：工作台 | 商品 | 订单 | 我的

├─ 工作台（/）
│   ├─ 快捷入口 → 商品列表 / 订单列表 / 库存预警 / 数据统计
│   └─ 关键卡片 → 点击「待处理订单」跳转 /orders?status=pending
│
├─ 商品（/goods）
│   ├─ 分类筛选 / 搜索
│   ├─ 商品卡片（点击）→ 商品编辑（/goods/edit?id=xxx）
│   ├─ 「+ 新增商品」按钮 → 商品新增（/goods/edit）
│   └─ 列表项操作：一键上/下架、一键改价（弹窗）
│
├─ 订单（/orders）
│   ├─ 状态 Tab：待付款/待发货/待收货/已完成/已取消
│   ├─ 订单卡片（点击）→ 订单详情（/orders/detail?id=xxx）
│   └─ 详情内操作：确认收货(待付款) / 发货 / 完成
│
└─ 我的（/me）
    ├─ 店铺设置（/settings）
    ├─ 数据统计（/stats）
    ├─ 库存管理（/stock）
    └─ 关于/帮助（/about）、退出登录
```

### 3.3 底部 Tab 导航（固定 4 个，大图标 + 文字）

| Tab | 图标示意 | 路由 | 角标（红点/数字） |
|---|---|---|---|
| 工作台 | 房子 | `/` | 无 |
| 商品 | 粮袋 | `/goods` | 低库存数（橙点） |
| 订单 | 小票 | `/orders` | 待处理订单数（红数字） |
| 我的 | 人像 | `/me` | 无 |

> 设计：Tab 栏高度 ≥ 56px，图标 ≥ 24px，文字 ≥ 14px，当前 Tab 用主色（建议暖橙 `#FF7A00`）高亮。

---

## 4. 各页面详细需求

### 4.1 登录页（P01）

**页面目标**：快速进入系统，避免父母记复杂密码。

**页面元素**
- 店招 Logo 占位（圆形，图标 + 「XX粮油店」）
- 手机号输入框（大字号，默认带县号提示）
- 登录方式单选：① 固定口令（默认 4~6 位，如 `8888`）② 短信验证码（预留接口）
- 「登录」大按钮（≥ 48px，主色）
- 「记住我」勾选（默认勾选，存 localStorage 登录态）
- 底部小字：忘记口令请联系子女/管理员

**字段清单**

| 字段名 | 类型 | 必填 | 示例值 |
|---|---|---|---|
| phone | string | 是（口令模式可空） | `138xxxx1234` |
| password | string | 是 | `8888` |
| remember | boolean | 否 | `true` |

**交互细节**
- 口令错误时整框红色抖动 + 文字「口令不对，请重新输入」。
- 登录成功后跳转上次页面或工作台。
- 已登录态（localStorage `token`）自动跳工作台，无需重复登录。

**边界与异常**
- 口令为空：按钮置灰不可点。
- 连续 5 次错误：锁定 1 分钟（本地计数），提示「稍后再试」。

---

### 4.2 工作台 / 首页（P02）

**页面目标**：一屏看清今天店里的经营状况，快速进入待办。

**页面元素（卡片式，从上到下）**
1. **欢迎条**：「下午好，张叔 👋 今天辛苦了」+ 日期。
2. **核心经营卡片（4 个并排/2×2）**：
   - 今日订单数（大字 + 「较昨日 ↑/↓」）
   - 今日销售额（大字 + 元）
   - 待处理订单（橙色，点击跳订单列表）
   - 低库存商品数（红色，点击跳库存）
3. **快捷入口（图标 + 文字，4 个）**：新增商品、查看订单、库存盘点、数据统计。
4. **待处理订单列表（前 3 条）**：订单号、商品摘要、金额、状态、时间。
5. **低库存提醒条**：「有 N 样货快没了，点我看」点击跳库存。

**字段清单（来自统计聚合）**

| 字段名 | 类型 | 说明 | 示例值 |
|---|---|---|---|
| todayOrders | number | 今日订单数 | `12` |
| todaySales | number | 今日销售额(元) | `1860.50` |
| pendingOrders | number | 待付款+待发货 | `3` |
| lowStockCount | number | 低于阈值商品数 | `5` |

**交互细节**
- 数据每进入页面刷新一次（读 localStorage 实时算）。
- 新订单到达（若在页面）触发语音播报（见 4.5）。

**边界与异常**
- 无任何订单：卡片显示「0」，待处理列表显示空状态「今天还没有订单，喝口水歇会儿~」。
- 数字为负增长：用灰色 ↓ 不标红，避免父母焦虑。

---

### 4.3 商品列表页（P03）

**页面目标**：快速浏览全部商品，按分类/搜索定位，执行上下架/改价。

**页面元素**
- 顶部搜索框（按名称模糊搜，大输入框）。
- 分类筛选横向滚动标签：全部 / 大米 / 面粉 / 糯米 / 杂粮 / 面条 / 食用油。
- 商品卡片列表（每卡：图占位、名称、规格·单位、售价、库存、状态徽标）。
- 卡片右下角操作：上/下架开关、改价按钮（弹窗）。
- 底部固定「+ 新增商品」大按钮。

**字段清单（列表展示用，完整见数据模型 Product）**

| 字段名 | 类型 | 必填 | 示例值 |
|---|---|---|---|
| name | string | 是 | `小町米` |
| categoryId | string | 是 | `cat_rice` |
| spec | string | 否 | `20斤` |
| unit | string | 是 | `袋` |
| salePrice | number | 是 | `95.00` |
| stock | number | 是 | `8` |
| status | enum | 是 | `on` / `off` |

**可执行操作**
- 点击卡片 → 进编辑页。
- 上/下架开关：即时切换，toast「已下架/已上架」。
- 「改价」按钮 → 弹窗输入新售价 → 二次确认 → 保存，记录改价时间。
- 「+ 新增商品」→ 编辑页（无 id）。

**交互细节**
- 下架商品灰显 + 「已下架」灰徽标。
- 低库存（stock ≤ threshold）卡片红字「库存告急」。
- 分类标签选中态用主色填充。

**边界与异常**
- 搜索无结果：空状态「没找到这个货，换个词试试或新增」。
- 商品图缺失：显示灰色占位图 + 首字（如「米」）。

---

### 4.4 商品新增/编辑页（P04）

**页面目标**：录入/修改一件商品，是日常高频操作，务必简单。

**页面元素（表单卡片，字段纵向排列，每项一行，标签左、输入右）**

| 字段名 | 类型 | 必填 | 示例值 | 说明 |
|---|---|---|---|---|
| name | string | 是 | `九台大米` | 商品名称 |
| categoryId | select | 是 | `cat_rice` | 六大分类 |
| spec | string | 否 | `20斤` | 规格描述 |
| unit | select | 是 | `袋` | 基准展示单位：袋/桶/kg/个 |
| unitWeight | number | 否 | `10` | 单件含量(kg)，用于换算统计 |
| costPrice | number | 是 | `88.00` | 进价(元) |
| salePrice | number | 是 | `95.00` | 售价(元) |
| stock | number | 是 | `10` | 当前库存(按 unit) |
| lowStockThreshold | number | 否 | `5` | 低库存预警阈值，默认 5 |
| status | switch | 是 | `on` | 上架/下架 |
| image | upload占位 | 否 | `占位图` | 图片占位，原型不实现真实上传 |
| salesVolume | number | 否 | `0` | 销量，新增默认 0 |

**可执行操作**
- 「保存」：校验必填 → 写入 Pinia + localStorage → 返回列表，toast「保存成功」。
- 「删除」（仅编辑态）：二次确认（红按钮）→ 删除 → 返回列表。
- 「返回」：未保存改动时提示「放弃修改？」。

**交互细节**
- 售价 < 进价时：黄色警告「售价低于进价，确定吗？」仍可保存。
- 数字键盘：进价/售价/库存点击唤起数字键盘（`inputmode="decimal"`）。
- 进价/售价保留 2 位小数，单位「元」。

**边界与异常**
- 名称空 / 分类空 / 售价空：保存按钮置灰。
- 库存填负数：拦截提示「库存不能小于 0」。
- 同名下架商品允许重复（提示「已有同名下架商品」）。

---

### 4.5 订单管理（P06 / P07）

#### 4.5.1 订单列表页（P06）

**页面目标**：按状态快速处理订单，不漏单。

**页面元素**
- 状态 Tab（横向）：待付款 / 待发货 / 待收货 / 已完成 / 已取消（取消可折叠）。
- 订单卡片：订单号、客户名、商品摘要（N 件）、金额、配送方式、时间、状态徽标。
- 待付款/待发货卡片带「确认/发货」快捷按钮。

**字段清单（列表展示）**

| 字段名 | 类型 | 示例值 |
|---|---|---|
| orderNo | string | `20260714-0001` |
| customerName | string | `王大爷` |
| itemSummary | string | `小町米×2、葵花油×1` |
| totalAmount | number | `283.00` |
| deliveryType | enum | `自提` / `配送` |
| status | enum | `pending_pay` 等 |
| createdAt | string | `2026-07-14 14:22` |

**交互细节**
- 新订单进入「待付款」：角标 +1，语音播报（Web Speech）。
- Tab 上显示各状态数量小红点。

**边界与异常**
- 某状态无订单：空状态「这个状态还没有订单」。

#### 4.5.2 订单详情页（P07）

**页面目标**：看清一笔订单的全部信息，执行状态流转。

**页面元素（分区卡片）**
1. 状态条：当前状态 + 进度（待付款→待发货→待收货→已完成）。
2. 客户信息：姓名、电话（可点击拨号 `tel:`）。
3. 收货信息：地址（自提则显示「到店自提」）。
4. 商品明细列表：名称、规格、单价、数量、小计。
5. 金额汇总：商品总额、配送费（如有）、实付。
6. 操作按钮（按状态动态显示）：
   - 待付款 → 「确认收款 / 取消订单」
   - 待发货 → 「发货 / 取消订单」
   - 待收货 → 「确认完成」
   - 已完成/已取消 → 仅展示，无操作。

**字段清单（详情用，完整见 Order / OrderItem）**

| 字段名 | 类型 | 示例值 |
|---|---|---|
| Order.orderNo | string | `20260714-0001` |
| Order.customer | object | `{name, phone, address}` |
| Order.items | array | `[{name, spec, price, qty, subtotal}]` |
| Order.deliveryFee | number | `0` / `5` |
| Order.paidAmount | number | `283.00` |
| Order.remark | string | `放门口就行` |

**交互细节**
- 「取消订单」：二次确认（红）+ 选取消原因（可选）→ 状态转 `cancelled`，库存回滚。
- 发货：填物流/自提标记 → 状态转 `shipped`。
- 完成：状态转 `completed`，销量累加。

**语音播报产品设想（P1 实现）**
- 使用浏览器 `SpeechSynthesis`（中文 `zh-CN`）。
- 触发：订单写入 localStorage 且状态为「待付款」时，页面前台则播报：「您有一笔新订单，金额 XX 元，请及时处理」。
- 设置页可开关「新订单语音提醒」。
- 降级：浏览器不支持语音时，仅用角标 + 震动（`navigator.vibrate`）提醒。

**边界与异常**
- 客户电话为空：不显示拨号按钮。
- 取消已发货订单：需二次强确认「已发货，确定取消并回滚库存？」。

---

### 4.6 库存管理页（P05）

**页面目标**：一眼看到哪些货快没了，能快速盘点加减。

**页面元素**
- 顶部预警区：红/橙提示「N 样货低于安全库存」。
- 库存列表（同商品列表，但突出 stock 与 threshold）。
- 每项右侧「+ 入库 / - 出库」步进按钮（每次 ±1 或自定义数量弹窗）。
- 支持按「仅看预警」筛选开关。

**字段清单（同 Product.stock / lowStockThreshold）**

| 字段名 | 类型 | 示例值 |
|---|---|---|
| name | string | `鲁花油` |
| unit | string | `桶` |
| stock | number | `2` |
| lowStockThreshold | number | `5` |
| lastRestockAt | string | `2026-07-10` |

**交互细节**
- 入库/出库后实时更新卡片 + 工作台预警数。
- 出库导致库存为 0：红色「已售罄」。

**边界与异常**
- 出库超过当前库存：拦截「库存不足，不能出这么多」。

---

### 4.7 数据统计页（P08）

**页面目标**：看趋势和排行，帮父母决定「该进什么货」。

**页面元素（卡片分区）**
1. 时间切换：今日 / 近7天（默认近7天）。
2. 销售额卡片 + 订单量卡片（大字 + 环比）。
3. 趋势图（折线/柱状，P1 用简单 SVG/Canvas 自绘，不引重型库）。
4. 热销商品 TOP5（条形 + 销量）。
5. 分类销售占比（环形图，自绘 SVG）。

**字段清单（统计聚合，见 Stats 实体）**

| 字段名 | 类型 | 示例值 |
|---|---|---|
| date | string | `2026-07-14` |
| sales | number | `1860.50` |
| orderCount | number | `12` |
| topGoods | array | `[{name, qty, amount}]` |
| categoryRatio | array | `[{catId, amount, ratio}]` |

**交互细节**
- 切换时间范围即时重算（本地聚合 Order 数据）。
- 图表点击图例可隐藏/显示分类。

**边界与异常**
- 无数据：图表区显示「还没有足够数据，多卖几天就有啦」。

---

### 4.8 店铺设置页（P09）& 我的（P10）

**页面目标**：配置店铺基础信息与偏好。

**我的页（P10）元素**
- 店主头像 + 店名 + 手机号。
- 菜单：店铺设置、数据统计、库存管理、关于/帮助、退出登录。

**店铺设置页（P09）字段**

| 字段名 | 类型 | 必填 | 示例值 |
|---|---|---|---|
| storeName | string | 是 | `城关粮油门市店` |
| phone | string | 是 | `138xxxx1234` |
| address | string | 否 | `县城解放路 28 号` |
| supportSelfPickup | boolean | 是 | `true` |
| supportDelivery | boolean | 是 | `true` |
| deliveryFee | number | 否 | `5.00` |
| freeDeliveryAmount | number | 否 | `100` |
| voiceAlert | boolean | 是 | `true` |
| lowStockDefault | number | 否 | `5` |

**交互细节**
- 开关「语音提醒」「自提/配送」即时保存。
- 退出登录：二次确认 → 清登录态 → 跳登录页。

**关于/帮助页（P11）**
- 大字操作指引（图文步骤）、版本号、子女联系方式占位。

---

## 5. 数据模型

> 所有数据存于 `localStorage`，键名前缀 `grain_admin_`。Pinia 各 store 读写对应键。字段类型：`string/number/boolean/enum/array/object`。

### 5.1 Category 分类

| 字段名 | 类型 | 说明 | 示例值 |
|---|---|---|---|
| id | string | 分类ID | `cat_rice` |
| name | string | 分类名 | `大米` |
| sort | number | 排序 | `1` |
| icon | string | 图标占位 | `rice` |

初始六类：`cat_rice`大米 / `cat_flour`面粉 / `cat_glutinous`糯米 / `cat_misc`杂粮 / `cat_noodle`面条 / `cat_oil`食用油。

### 5.2 Product 商品

| 字段名 | 类型 | 必填 | 说明 | 示例值 |
|---|---|---|---|---|
| id | string | 是 | 商品ID | `p_1001` |
| name | string | 是 | 名称 | `小町米` |
| categoryId | string | 是 | 分类 | `cat_rice` |
| spec | string | 否 | 规格描述 | `20斤` |
| unit | enum | 是 | 基准单位: 袋/桶/kg/个 | `袋` |
| unitWeight | number | 否 | 单件含量kg | `10` |
| costPrice | number | 是 | 进价(元) | `88.00` |
| salePrice | number | 是 | 售价(元) | `95.00` |
| stock | number | 是 | 库存(按unit) | `8` |
| lowStockThreshold | number | 否 | 预警阈值 | `5` |
| status | enum | 是 | on/off | `on` |
| salesVolume | number | 否 | 累计销量 | `36` |
| image | string | 否 | 图占位 | `''` |
| createdAt | string | 是 | 创建时间 | `2026-07-01` |
| updatedAt | string | 是 | 更新时间 | `2026-07-14` |

### 5.3 Order 订单

| 字段名 | 类型 | 必填 | 说明 | 示例值 |
|---|---|---|---|---|
| id | string | 是 | 订单ID | `o_20260714001` |
| orderNo | string | 是 | 订单号 | `20260714-0001` |
| customerId | string | 是 | 客户ID | `c_01` |
| customerName | string | 是 | 客户名 | `王大爷` |
| phone | string | 否 | 电话 | `139xxxx` |
| address | string | 否 | 收货地址 | `解放路32号` |
| deliveryType | enum | 是 | 自提/配送 | `delivery` |
| status | enum | 是 | 状态(见§6) | `pending_pay` |
| items | array | 是 | 订单项 | `[OrderItem]` |
| totalAmount | number | 是 | 实付 | `283.00` |
| deliveryFee | number | 否 | 配送费 | `5.00` |
| remark | string | 否 | 备注 | `放门口` |
| createdAt | string | 是 | 下单时间 | `2026-07-14 14:22` |
| updatedAt | string | 是 | 更新时间 | `2026-07-14 15:00` |

### 5.4 OrderItem 订单项

| 字段名 | 类型 | 说明 | 示例值 |
|---|---|---|---|
| productId | string | 商品ID | `p_1001` |
| name | string | 快照名称 | `小町米` |
| spec | string | 快照规格 | `20斤` |
| unit | string | 单位 | `袋` |
| price | number | 快照单价 | `95.00` |
| qty | number | 数量 | `2` |
| subtotal | number | 小计 | `190.00` |

### 5.5 Customer 客户

| 字段名 | 类型 | 说明 | 示例值 |
|---|---|---|---|
| id | string | ID | `c_01` |
| name | string | 姓名 | `王大爷` |
| phone | string | 电话 | `139xxxx` |
| address | string | 常用地址 | `解放路32号` |
| totalOrders | number | 累计下单 | `8` |

### 5.6 Store 店铺设置

对应 §4.8 店铺设置字段（storeName / phone / address / supportSelfPickup / supportDelivery / deliveryFee / freeDeliveryAmount / voiceAlert / lowStockDefault）。

### 5.7 Stats 统计（运行时聚合，不单独持久化）

由 Order + Product 实时计算，结构见 §4.7 字段清单。可选缓存当日汇总到 `grain_admin_stats_daily`。

### 5.8 初始 Mock 数据示例（节选自真实商品）

```json
{
  "categories": [
    {"id":"cat_rice","name":"大米","sort":1},
    {"id":"cat_flour","name":"面粉","sort":2},
    {"id":"cat_glutinous","name":"糯米","sort":3},
    {"id":"cat_misc","name":"杂粮","sort":4},
    {"id":"cat_noodle","name":"面条","sort":5},
    {"id":"cat_oil","name":"食用油","sort":6}
  ],
  "products": [
    {"id":"p_1001","name":"小町米","categoryId":"cat_rice","spec":"","unit":"袋","unitWeight":10,"costPrice":88,"salePrice":95,"stock":8,"lowStockThreshold":5,"status":"on","salesVolume":36,"image":"","createdAt":"2026-07-01","updatedAt":"2026-07-14"},
    {"id":"p_1002","name":"九台大米","categoryId":"cat_rice","spec":"20斤","unit":"袋","unitWeight":10,"costPrice":85,"salePrice":92,"stock":3,"lowStockThreshold":5,"status":"on","salesVolume":20,"image":"","createdAt":"2026-07-01","updatedAt":"2026-07-10"},
    {"id":"p_1003","name":"玉田皋大米","categoryId":"cat_rice","spec":"20斤","unit":"袋","unitWeight":10,"costPrice":90,"salePrice":98,"stock":10,"lowStockThreshold":5,"status":"on","salesVolume":15,"image":"","createdAt":"2026-07-01","updatedAt":"2026-07-12"},
    {"id":"p_2001","name":"天山白面","categoryId":"cat_flour","spec":"20斤","unit":"袋","unitWeight":10,"costPrice":78,"salePrice":85,"stock":6,"lowStockThreshold":5,"status":"on","salesVolume":40,"image":"","createdAt":"2026-07-01","updatedAt":"2026-07-13"},
    {"id":"p_2002","name":"无添加白面","categoryId":"cat_flour","spec":"50斤大袋","unit":"袋","unitWeight":25,"costPrice":175,"salePrice":190,"stock":4,"lowStockThreshold":3,"status":"on","salesVolume":12,"image":"","createdAt":"2026-07-01","updatedAt":"2026-07-09"},
    {"id":"p_2003","name":"天山雪花粉","categoryId":"cat_flour","spec":"","unit":"袋","unitWeight":10,"costPrice":82,"salePrice":90,"stock":9,"lowStockThreshold":5,"status":"on","salesVolume":18,"image":"","createdAt":"2026-07-01","updatedAt":"2026-07-11"},
    {"id":"p_3001","name":"江米","categoryId":"cat_glutinous","spec":"大袋","unit":"袋","unitWeight":25,"costPrice":120,"salePrice":135,"stock":2,"lowStockThreshold":3,"status":"on","salesVolume":6,"image":"","createdAt":"2026-07-02","updatedAt":"2026-07-08"},
    {"id":"p_3002","name":"糯米粉","categoryId":"cat_glutinous","spec":"2斤","unit":"袋","unitWeight":1,"costPrice":9,"salePrice":12,"stock":6,"lowStockThreshold":5,"status":"on","salesVolume":9,"image":"","createdAt":"2026-07-02","updatedAt":"2026-07-10"},
    {"id":"p_4001","name":"小米","categoryId":"cat_misc","spec":"10斤","unit":"袋","unitWeight":5,"costPrice":42,"salePrice":48,"stock":4,"lowStockThreshold":5,"status":"on","salesVolume":22,"image":"","createdAt":"2026-07-02","updatedAt":"2026-07-12"},
    {"id":"p_4002","name":"荞麦粉","categoryId":"cat_misc","spec":"5kg","unit":"袋","unitWeight":5,"costPrice":28,"salePrice":33,"stock":5,"lowStockThreshold":5,"status":"off","salesVolume":4,"image":"","createdAt":"2026-07-02","updatedAt":"2026-07-05"},
    {"id":"p_5001","name":"挂面","categoryId":"cat_noodle","spec":"500克","unit":"袋","unitWeight":0.5,"costPrice":3.5,"salePrice":5,"stock":30,"lowStockThreshold":10,"status":"on","salesVolume":120,"image":"","createdAt":"2026-07-03","updatedAt":"2026-07-14"},
    {"id":"p_5002","name":"刀削面","categoryId":"cat_noodle","spec":"","unit":"个","unitWeight":0.2,"costPrice":4,"salePrice":6,"stock":14,"lowStockThreshold":10,"status":"on","salesVolume":30,"image":"","createdAt":"2026-07-03","updatedAt":"2026-07-14"},
    {"id":"p_6001","name":"葵花油","categoryId":"cat_oil","spec":"10斤","unit":"桶","unitWeight":5,"costPrice":68,"salePrice":75,"stock":2,"lowStockThreshold":5,"status":"on","salesVolume":50,"image":"","createdAt":"2026-07-01","updatedAt":"2026-07-13"},
    {"id":"p_6002","name":"鲁花油","categoryId":"cat_oil","spec":"","unit":"桶","unitWeight":5,"costPrice":135,"salePrice":150,"stock":5,"lowStockThreshold":5,"status":"on","salesVolume":28,"image":"","createdAt":"2026-07-01","updatedAt":"2026-07-12"},
    {"id":"p_6003","name":"大豆油","categoryId":"cat_oil","spec":"","unit":"桶","unitWeight":5,"costPrice":58,"salePrice":65,"stock":7,"lowStockThreshold":5,"status":"on","salesVolume":35,"image":"","createdAt":"2027-07-01","updatedAt":"2026-07-11"}
  ],
  "customers": [
    {"id":"c_01","name":"王大爷","phone":"13900001234","address":"解放路32号","totalOrders":8},
    {"id":"c_02","name":"李婶","phone":"13900005678","address":"文化街9号","totalOrders":5}
  ],
  "orders": [
    {"id":"o_20260714001","orderNo":"20260714-0001","customerId":"c_01","customerName":"王大爷","phone":"13900001234","address":"解放路32号","deliveryType":"delivery","status":"pending_pay","items":[{"productId":"p_1001","name":"小町米","spec":"","unit":"袋","price":95,"qty":2,"subtotal":190},{"productId":"p_6001","name":"葵花油","spec":"10斤","unit":"桶","price":75,"qty":1,"subtotal":75}],"totalAmount":283,"deliveryFee":5,"remark":"放门口就行","createdAt":"2026-07-14 14:22","updatedAt":"2026-07-14 14:22"}
  ],
  "store": {
    "storeName":"城关粮油门市店","phone":"13800001234","address":"县城解放路28号",
    "supportSelfPickup":true,"supportDelivery":true,"deliveryFee":5,"freeDeliveryAmount":100,
    "voiceAlert":true,"lowStockDefault":5
  }
}
```

> 说明：初始 mock 仅放代表性商品（覆盖六大类 + 含上架/下架/低库存/售罄样例）。开发时应把 `商品分类整理.md` 中全部 40 项录入，规格/单位按该文档归一化结果填入，缺失袋数暂以 `0` 或估算值占位并标记待补。

---

## 6. 订单状态流转图（状态机）

```
                客户下单
                   │
                   ▼
            ┌─────────────┐
            │  待付款      │  pending_pay
            │ (pending_pay)│
            └──────┬──────┘
       ┌───────────┼────────────┐
  商家确认收款   客户/超时取消    客户支付
       │               │            │
       │               ▼            ▼
       │         ┌──────────┐  ┌──────────┐
       │         │ 已取消    │  │ 待发货    │  pending_ship
       │         │ cancelled│  │(pending_..│
       │         └──────────┘  └────┬─────┘
       │                          商家发货
       │                            │
       │                            ▼
       │                     ┌──────────┐
       │                     │ 待收货    │  shipped
       │                     │(shipped) │
       │                     └────┬─────┘
       │                 客户签收/商家确认完成
       │                          │
       │                          ▼
       │                   ┌──────────┐
       └──────────────────▶│ 已完成    │  completed
                           │(completed)│
                           └──────────┘

分支说明：
- 待付款 → 已取消：商家取消 或 客户未支付超时（原型用本地时间模拟，默认30分钟）。
- 待发货 → 已取消：已付款但商家/客户协商取消，库存回滚。
- 待收货 → 已完成：客户签收或商家代确认。
- 已取消/已完成 为终态，不可再流转（仅查看）。
- 取消订单：库存回滚 + 销量不计入。
```

**状态枚举值（与 Order.status 对应）**
`pending_pay` 待付款 / `pending_ship` 待发货 / `shipped` 待收货 / `completed` 已完成 / `cancelled` 已取消。

---

## 7. 中老年友好与体验要求（可执行清单）

| 项 | 硬性要求 | 验收标准 |
|---|---|---|
| 字号 | 正文 ≥ 16px，价格/关键数字 ≥ 22px，标题 ≥ 20px | 用浏览器缩放 100% 直读无压力 |
| 按钮 | 主操作按钮高度 ≥ 48px，点击区 ≥ 44×44px | 戴老花镜可准确点中 |
| 颜色预警 | 低库存=橙 `#FF9500`；待处理=红 `#FF3B30`；正常=绿 `#34C759`；主色=暖橙 `#FF7A00` | 一眼区分紧急程度 |
| 二次确认 | 删除商品、下架、取消订单、改价 必须弹窗确认；危险按钮红底白字 | 误触有拦截 |
| 输入友好 | 数字字段 `inputmode="decimal"` 唤起数字键盘；电话 `tel:` 直拨 | 不用切输入法 |
| 空状态 | 每个列表空态有引导文案 + 操作按钮（如「去新增第一个商品」） | 不会卡住不知怎么办 |
| 反馈 | 所有保存/操作后有 toast（≥1.5 秒），不静默 | 知道操作成功与否 |
| 导航 | 底部 4 Tab 固定；返回键明确；不深层嵌套 | 3 步内到核心功能 |
| 语音 | 新订单语音播报（可关）；不支持时震动+角标降级 | 不漏单 |
| 防抖 | 入库/出库步进防连点；保存防重复提交 | 数据不错乱 |
| 容错 | 关键数字负数/空拦截；退出未保存提示 | 不丢数据 |

---

## 8. MVP 范围与迭代建议

### 8.1 本次 MVP（P0 + 基础 P1，必须可运行原型）

- **登录**（固定口令，记住登录态）。
- **工作台**：4 张核心卡片 + 快捷入口 + 待处理/低库存预览。
- **商品管理**：列表（分类筛选/搜索）、新增/编辑、一键上/下架、一键改价、删除（二次确认）。
- **库存管理**：库存展示、低库存预警、入库/出库步进。
- **订单管理**：列表（5 状态 Tab）、详情、状态流转（确认/发货/完成/取消）、取消回滚库存。
- **数据统计（基础版）**：今日/近7天销售额与订单量、热销 TOP5、分类占比（自绘 SVG 图）。
- **店铺设置 + 我的**：基础信息、自提/配送开关、语音提醒开关、退出登录。
- **数据**：完整录入 40 项真实商品（六大类），localStorage 持久化，刷新不丢。

### 8.2 P1（MVP 后紧接）

- 新订单语音播报正式接入 + 震动降级。
- 商品图真实上传（占位改为本地选择预览）。
- 数据统计增加环比、趋势折线交互。
- 短信验证码登录（接预留接口）。

### 8.3 P2（后续迭代）

- 客户管理：客户列表、复购提醒、会员价。
- 营销：满减、优惠券、接龙团购。
- 多店员/简单权限（店员只能看不能改价）。
- 与小程序商城订单实时同步（接真实后端）。
- 进货单/供应商管理。

---

## 附录：技术落地提示（给开发）

- 脚手架：Vue3 + Vite + Pinia + Vue Router（hash 路由，方便本地 file/部署）。
- 持久化：`pinia-plugin-persistedstate` 或手写 `watch` 同步 localStorage（键前缀 `grain_admin_`）。
- 图表：趋势/占比用原生 SVG 自绘，避免引 ECharts 等重型库（包体 & 复杂度）。
- 语音：`window.speechSynthesis`，中文 `zh-CN`，设置可关。
- 单位规范：界面统一以「袋/桶/kg/个」展示；统计换算用 `unitWeight` 归一为 kg。
- 待补数据：初始 mock 中缺失袋数的商品，先以估算值占位并加 `todo` 注释，待店主盘点后修正。
