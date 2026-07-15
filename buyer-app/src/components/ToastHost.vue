<template>
  <Transition name="toast">
    <div v-if="toast.visible" class="toast">{{ toast.text }}</div>
  </Transition>
</template>

<script setup>
import { useToast } from '../store/useToast'
const toast = useToast()
</script>

<style scoped>
.toast {
  position: fixed;
  left: 50%; top: 50%;
  transform: translate(-50%, -50%);
  background: rgba(42, 31, 20, 0.86);
  color: #fff;
  font-size: var(--font-size-md);
  padding: 12px 20px;
  border-radius: var(--radius-md);
  z-index: 200;
  max-width: 70vw;
  text-align: center;
}
.toast-enter-active, .toast-leave-active { transition: opacity .2s; }
.toast-enter-from, .toast-leave-to { opacity: 0; }
</style>
