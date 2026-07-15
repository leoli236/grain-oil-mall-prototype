<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '../store/useProductStore'
import { useAppStore } from '../store/useAppStore'
import NavBar from '../components/NavBar.vue'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const app = useAppStore()

const isEdit = computed(() => !!route.params.id)
const form = ref({
  id: '', name: '', categoryId: 'rice', spec: '', unit: '袋',
  costPrice: '', price: '', stock: '', lowStockThreshold: 5, status: 'on'
})

onMounted(() => {
  if (isEdit.value) {
    const p = productStore.getById(route.params.id)
    if (p) form.value = { ...p }
  }
})

const units = ['袋', '桶', '瓶', '把', '包', '份', 'kg', '个']

function save() {
  const f = form.value
  if (!f.name.trim()) { app.toast('请填写商品名称', 'error'); return }
  if (!f.spec.trim()) { app.toast('请填写规格', 'error'); return }
  if (f.price === '' || Number(f.price) <= 0) { app.toast('请填写正确的售价', 'error'); return }
  productStore.saveProduct({
    ...f,
    costPrice: Number(f.costPrice) || 0,
    price: Number(f.price),
    stock: Number(f.stock) || 0,
    lowStockThreshold: Number(f.lowStockThreshold) || 5
  })
  app.toast(isEdit.value ? '已保存修改' : '商品已添加')
  router.back()
}
</script>

<template>
  <div class="page page-no-tab">
    <NavBar :title="isEdit ? '编辑商品' : '新增商品'" back />

    <div class="page-scroll">
      <div class="card">
        <div class="field">
          <label class="field__label">商品名称 <span class="req">*</span></label>
          <input class="input" v-model="form.name" placeholder="如：小町米" />
        </div>

        <div class="field">
          <label class="field__label">商品分类 <span class="req">*</span></label>
          <div class="cat-picker">
            <button
              v-for="c in productStore.categories"
              :key="c.id"
              class="cat-pick"
              :class="{ 'cat-pick--active': form.categoryId === c.id }"
              @click="form.categoryId = c.id"
            >{{ c.name }}</button>
          </div>
        </div>

        <div class="field">
          <label class="field__label">规格 <span class="req">*</span></label>
          <input class="input" v-model="form.spec" placeholder="如：10kg/袋" />
        </div>

        <div class="field">
          <label class="field__label">计量单位</label>
          <div class="cat-picker">
            <button
              v-for="u in units"
              :key="u"
              class="cat-pick"
              :class="{ 'cat-pick--active': form.unit === u }"
              @click="form.unit = u"
            >{{ u }}</button>
          </div>
        </div>
      </div>

      <div class="card mt-3">
        <div class="field-row">
          <div class="field">
            <label class="field__label">进价（元）</label>
            <input class="input" v-model="form.costPrice" type="number" inputmode="decimal" placeholder="0" />
          </div>
          <div class="field">
            <label class="field__label">售价（元）<span class="req">*</span></label>
            <input class="input" v-model="form.price" type="number" inputmode="decimal" placeholder="0" />
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label class="field__label">库存</label>
            <input class="input" v-model="form.stock" type="number" inputmode="numeric" placeholder="0" />
          </div>
          <div class="field">
            <label class="field__label">低库存预警值</label>
            <input class="input" v-model="form.lowStockThreshold" type="number" inputmode="numeric" placeholder="5" />
          </div>
        </div>

        <div class="field" style="margin-bottom:0">
          <label class="field__label">上架状态</label>
          <div class="status-switch">
            <button
              class="status-btn"
              :class="{ 'status-btn--on': form.status === 'on' }"
              @click="form.status = 'on'"
            >上架在售</button>
            <button
              class="status-btn"
              :class="{ 'status-btn--off': form.status === 'off' }"
              @click="form.status = 'off'"
            >暂不销售</button>
          </div>
        </div>
      </div>

      <button class="btn btn--primary btn--block save-btn" @click="save">保存商品</button>
    </div>
  </div>
</template>

<style scoped>
.field-row { display: flex; gap: var(--space-3); }
.field-row .field { flex: 1; }

.cat-picker { display: flex; flex-wrap: wrap; gap: var(--space-2); }
.cat-pick {
  padding: 10px var(--space-4);
  border-radius: var(--radius-pill);
  border: 1.5px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: var(--font-size-body);
}
.cat-pick--active {
  background: var(--color-primary);
  color: #fff;
  border-color: var(--color-primary);
  font-weight: var(--font-weight-bold);
}

.status-switch { display: flex; gap: var(--space-3); }
.status-btn {
  flex: 1;
  height: var(--btn-height);
  border-radius: var(--radius-md);
  border: 1.5px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: var(--font-size-body);
  font-weight: var(--font-weight-medium);
}
.status-btn--on { background: var(--color-success-soft); color: var(--color-success); border-color: var(--color-success); font-weight: var(--font-weight-bold); }
.status-btn--off { background: var(--color-surface-sunken); color: var(--color-text-muted); border-color: var(--color-border-strong); font-weight: var(--font-weight-bold); }

.save-btn {
  height: var(--btn-height-lg);
  font-size: var(--font-size-body-lg);
  margin-top: var(--space-5);
}
</style>
