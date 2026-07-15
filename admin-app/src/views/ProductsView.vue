<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../store/useProductStore'
import { useAppStore } from '../store/useAppStore'
import NavBar from '../components/NavBar.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'

const router = useRouter()
const productStore = useProductStore()
const app = useAppStore()

const activeCat = ref('all')
const keyword = ref('')

const cats = computed(() => [{ id: 'all', name: '全部', short: '全' }, ...productStore.categories])

const list = computed(() => {
  let arr = productStore.products
  if (activeCat.value !== 'all') arr = arr.filter(p => p.categoryId === activeCat.value)
  if (keyword.value.trim()) {
    const k = keyword.value.trim()
    arr = arr.filter(p => p.name.includes(k))
  }
  return arr
})

function catColor(id) {
  const c = productStore.categoryMap[id]
  return c ? c.color : 'var(--color-primary)'
}
function catShort(id) {
  const c = productStore.categoryMap[id]
  return c ? c.short : '品'
}

function toggle(p) {
  productStore.toggleStatus(p.id)
  app.toast(p.status === 'on' ? p.name + ' 已上架' : p.name + ' 已下架')
}

function edit(p) { router.push({ name: 'product-edit', params: { id: p.id } }) }
function add() { router.push({ name: 'product-edit' }) }

// 删除确认
const delTarget = ref(null)
function askDelete(p) { delTarget.value = p }
function confirmDelete() {
  if (delTarget.value) {
    productStore.removeProduct(delTarget.value.id)
    app.toast('已删除 ' + delTarget.value.name)
    delTarget.value = null
  }
}

function stockClass(p) {
  if (p.stock <= 0) return 'stock--out'
  if (p.stock <= p.lowStockThreshold) return 'stock--low'
  return ''
}
</script>

<template>
  <div class="page">
    <NavBar title="商品管理" :back="false" />

    <div class="prod-search">
      <input class="input" v-model="keyword" placeholder="🔍 搜索商品名称" />
    </div>

    <div class="prod-chips">
      <div class="chips">
        <button
          v-for="c in cats"
          :key="c.id"
          class="chip"
          :class="{ 'chip--active': activeCat === c.id }"
          @click="activeCat = c.id"
        >{{ c.name }}</button>
      </div>
    </div>

    <div class="page-scroll" style="padding-top:0">
      <div v-if="list.length === 0" class="empty">
        <div class="empty__icon">📦</div>
        <div class="empty__text">没有找到商品</div>
      </div>

      <div v-for="p in list" :key="p.id" class="card prod" :class="{ 'prod--off': p.status === 'off' }">
        <div class="prod__top">
          <div class="cat-icon" :style="{ background: catColor(p.categoryId), width: '48px', height: '48px', fontSize: '20px' }">
            {{ catShort(p.categoryId) }}
          </div>
          <div class="prod__info">
            <div class="prod__name">
              {{ p.name }}
              <span v-if="p.status === 'off'" class="tag prod__offtag">已下架</span>
            </div>
            <div class="prod__spec txt-sec">{{ p.spec }} · 销量 {{ p.sales }}</div>
          </div>
        </div>

        <div class="prod__mid">
          <div class="prod__price">
            <span class="txt-price" style="font-size:24px">¥{{ p.price }}</span>
            <span class="txt-muted prod__cost">进 ¥{{ p.costPrice }}</span>
          </div>
          <div class="prod__stock" :class="stockClass(p)">
            库存 {{ p.stock }} {{ p.unit }}
            <span v-if="p.stock <= 0"> · 缺货</span>
            <span v-else-if="p.stock <= p.lowStockThreshold"> · 偏低</span>
          </div>
        </div>

        <div class="prod__actions">
          <button class="btn btn--sm btn--outline" @click="edit(p)">编辑</button>
          <button
            class="btn btn--sm"
            :class="p.status === 'on' ? 'btn--outline' : 'btn--ghost'"
            @click="toggle(p)"
          >{{ p.status === 'on' ? '下架' : '上架' }}</button>
          <button class="btn btn--sm btn--outline prod__del" @click="askDelete(p)">删除</button>
        </div>
      </div>
    </div>

    <button class="fab" @click="add">＋</button>

    <ConfirmDialog
      :show="!!delTarget"
      title="删除商品"
      :message="delTarget ? '确定删除「' + delTarget.name + '」吗？删除后不可恢复。' : ''"
      confirm-text="删除"
      danger
      @confirm="confirmDelete"
      @cancel="delTarget = null"
    />
  </div>
</template>

<style scoped>
.prod-search { padding: var(--space-3) var(--space-4) var(--space-2); }
.prod-chips { padding: 0 var(--space-4) var(--space-3); }

.prod { margin-bottom: var(--space-3); }
.prod--off { opacity: .72; }
.prod__top { display: flex; gap: var(--space-3); align-items: center; }
.prod__info { flex: 1; min-width: 0; }
.prod__name { font-size: var(--font-size-body-lg); font-weight: var(--font-weight-bold); display: flex; align-items: center; gap: 8px; }
.prod__offtag { background: var(--color-surface-sunken); color: var(--color-text-muted); }
.prod__spec { font-size: var(--font-size-sm); margin-top: 4px; }

.prod__mid { display: flex; align-items: center; justify-content: space-between; margin-top: var(--space-3); }
.prod__cost { font-size: var(--font-size-sm); margin-left: 8px; }
.prod__stock { font-size: var(--font-size-sm); color: var(--color-text-secondary); font-weight: var(--font-weight-medium); }
.stock--low { color: var(--color-warning); font-weight: var(--font-weight-bold); }
.stock--out { color: var(--color-danger); font-weight: var(--font-weight-bold); }

.prod__actions { display: flex; gap: var(--space-2); margin-top: var(--space-3); }
.prod__actions .btn { flex: 1; }
.prod__del { color: var(--color-danger); border-color: var(--color-danger-soft); }
</style>
