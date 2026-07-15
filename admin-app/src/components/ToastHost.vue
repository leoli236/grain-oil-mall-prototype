<script setup>
import { useAppStore } from '../store/useAppStore'
const app = useAppStore()
</script>

<template>
  <div class="toast-host">
    <transition-group name="toast">
      <div
        v-for="t in app.toasts"
        :key="t.id"
        class="toast"
        :class="'toast--' + t.type"
      >
        <span class="toast__icon">
          {{ t.type === 'success' ? '✓' : t.type === 'error' ? '✕' : 'ℹ' }}
        </span>
        <span>{{ t.msg }}</span>
      </div>
    </transition-group>
  </div>
</template>

<style scoped>
.toast-host {
  position: fixed;
  top: 80px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2000;
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  pointer-events: none;
}
.toast {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  background: rgba(42, 31, 20, 0.9);
  color: #fff;
  border-radius: var(--radius-pill);
  font-size: var(--font-size-body);
  font-weight: var(--font-weight-medium);
  box-shadow: var(--shadow-float);
  max-width: 90vw;
}
.toast__icon {
  display: inline-flex;
  width: 20px; height: 20px;
  align-items: center; justify-content: center;
  border-radius: 50%;
  font-size: 13px;
  font-weight: bold;
}
.toast--success .toast__icon { background: var(--color-success); }
.toast--error .toast__icon { background: var(--color-danger); }
.toast--info .toast__icon { background: var(--color-info); }
.toast-enter-active, .toast-leave-active { transition: all .25s; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(-10px); }
</style>
