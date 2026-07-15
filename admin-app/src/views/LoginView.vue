<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../store/useAppStore'

const router = useRouter()
const app = useAppStore()
const phone = ref('13803150000')
const pwd = ref('123456')

function login() {
  if (!phone.value || !pwd.value) {
    app.toast('请输入账号和密码', 'error')
    return
  }
  sessionStorage.setItem('laoli_logged', '1')
  app.toast('欢迎回来，' + app.store.owner + '！')
  router.replace({ name: 'dashboard' })
}
</script>

<template>
  <div class="login">
    <div class="login__brand">
      <div class="login__logo">粮</div>
      <div class="login__name">{{ app.store.name }}</div>
      <div class="login__slogan">{{ app.store.slogan }}</div>
    </div>

    <div class="login__card">
      <div class="login__title">商家管理登录</div>
      <div class="field">
        <label class="field__label">手机号</label>
        <input class="input" v-model="phone" type="tel" placeholder="请输入手机号" />
      </div>
      <div class="field">
        <label class="field__label">密码</label>
        <input class="input" v-model="pwd" type="password" placeholder="请输入密码" />
      </div>
      <button class="btn btn--primary btn--block login__btn" @click="login">登 录</button>
      <div class="login__hint">演示账号已预填，直接点登录即可</div>
    </div>
  </div>
</template>

<style scoped>
.login {
  min-height: 100vh;
  padding: 0 var(--space-5);
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: linear-gradient(160deg, #FCEBD8 0%, var(--color-bg) 45%);
}
.login__brand {
  text-align: center;
  margin-bottom: var(--space-8);
}
.login__logo {
  width: 84px; height: 84px;
  margin: 0 auto var(--space-4);
  border-radius: 24px;
  background: var(--color-primary);
  color: #fff;
  font-size: 44px;
  font-weight: var(--font-weight-bold);
  display: flex; align-items: center; justify-content: center;
  box-shadow: var(--shadow-card);
}
.login__name {
  font-size: var(--font-size-price-lg);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
}
.login__slogan {
  font-size: var(--font-size-body);
  color: var(--color-text-secondary);
  margin-top: var(--space-2);
}
.login__card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: var(--space-6) var(--space-5);
  box-shadow: var(--shadow-card);
}
.login__title {
  font-size: var(--font-size-title);
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--space-5);
  text-align: center;
}
.login__btn {
  height: var(--btn-height-lg);
  font-size: var(--font-size-body-lg);
  margin-top: var(--space-3);
}
.login__hint {
  text-align: center;
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  margin-top: var(--space-4);
}
</style>
