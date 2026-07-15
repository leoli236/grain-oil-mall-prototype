<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../store/useAppStore'
import { db } from '../data/db'
import NavBar from '../components/NavBar.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'

const router = useRouter()
const app = useAppStore()
const form = ref({ ...app.store })
const showReset = ref(false)

function save() {
  app.saveStore({
    ...form.value,
    deliveryRange: Number(form.value.deliveryRange) || 0,
    minOrder: Number(form.value.minOrder) || 0,
    deliveryFee: Number(form.value.deliveryFee) || 0
  })
  app.toast('店铺设置已保存')
}

function doReset() {
  db.reset()
  showReset.value = false
  app.toast('已恢复演示数据')
  setTimeout(() => location.reload(), 600)
}
</script>

<template>
  <div class="page page-no-tab">
    <NavBar title="店铺设置" back />

    <div class="page-scroll">
      <div class="card">
        <div class="field">
          <label class="field__label">店铺名称</label>
          <input class="input" v-model="form.name" />
        </div>
        <div class="field">
          <label class="field__label">店铺标语</label>
          <input class="input" v-model="form.slogan" />
        </div>
        <div class="field">
          <label class="field__label">店主姓名</label>
          <input class="input" v-model="form.owner" />
        </div>
        <div class="field">
          <label class="field__label">联系电话</label>
          <input class="input" v-model="form.phone" type="tel" />
        </div>
        <div class="field" style="margin-bottom:0">
          <label class="field__label">营业时间</label>
          <input class="input" v-model="form.businessHours" />
        </div>
      </div>

      <div class="card mt-3">
        <div class="field">
          <label class="field__label">店铺公告</label>
          <textarea class="textarea" v-model="form.notice" rows="3"></textarea>
        </div>
        <div class="field">
          <label class="field__label">自提地址</label>
          <input class="input" v-model="form.selfPickAddr" />
        </div>
        <div class="field-row">
          <div class="field">
            <label class="field__label">配送范围(km)</label>
            <input class="input" v-model="form.deliveryRange" type="number" inputmode="numeric" />
          </div>
          <div class="field">
            <label class="field__label">起送金额</label>
            <input class="input" v-model="form.minOrder" type="number" inputmode="numeric" />
          </div>
        </div>
        <div class="field" style="margin-bottom:0">
          <label class="field__label">配送费</label>
          <input class="input" v-model="form.deliveryFee" type="number" inputmode="decimal" />
        </div>
      </div>

      <!-- 新订单语音播报 -->
      <div class="card mt-3 switch-card">
        <div>
          <div class="switch-card__title">新订单语音播报</div>
          <div class="txt-sec switch-card__desc">来新订单时自动语音提醒，避免漏单</div>
        </div>
        <button
          class="switch"
          :class="{ 'switch--on': form.voiceNotify }"
          @click="form.voiceNotify = !form.voiceNotify"
        >
          <span class="switch__dot"></span>
        </button>
      </div>

      <button class="btn btn--primary btn--block save-btn" @click="save">保存设置</button>
      <button class="btn btn--outline btn--block reset-btn" @click="showReset = true">恢复演示数据</button>
    </div>

    <ConfirmDialog
      :show="showReset"
      title="恢复演示数据"
      message="将清空当前所有改动，恢复为初始演示数据。确定吗？"
      confirm-text="恢复"
      danger
      @confirm="doReset"
      @cancel="showReset = false"
    />
  </div>
</template>

<style scoped>
.field-row { display: flex; gap: var(--space-3); }
.field-row .field { flex: 1; }

.switch-card { display: flex; align-items: center; justify-content: space-between; }
.switch-card__title { font-size: var(--font-size-body-lg); font-weight: var(--font-weight-bold); }
.switch-card__desc { font-size: var(--font-size-sm); margin-top: 4px; }
.switch {
  width: 56px; height: 32px;
  border-radius: 999px;
  border: none;
  background: var(--color-border-strong);
  position: relative;
  transition: background .2s;
  flex-shrink: 0;
}
.switch--on { background: var(--color-success); }
.switch__dot {
  position: absolute;
  top: 3px; left: 3px;
  width: 26px; height: 26px;
  border-radius: 50%;
  background: #fff;
  transition: transform .2s;
  box-shadow: var(--shadow-sm);
}
.switch--on .switch__dot { transform: translateX(24px); }

.save-btn { height: var(--btn-height-lg); font-size: var(--font-size-body-lg); margin-top: var(--space-5); }
.reset-btn { margin-top: var(--space-3); color: var(--color-text-secondary); }
</style>
