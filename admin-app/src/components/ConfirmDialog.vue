<script setup>
defineProps({
  show: Boolean,
  title: { type: String, default: '确认操作' },
  message: { type: String, default: '' },
  confirmText: { type: String, default: '确定' },
  cancelText: { type: String, default: '取消' },
  danger: { type: Boolean, default: false }
})
const emit = defineEmits(['confirm', 'cancel'])
</script>

<template>
  <transition name="fade">
    <div v-if="show" class="mask" @click.self="emit('cancel')">
      <div class="dialog">
        <div class="dialog__title">{{ title }}</div>
        <div class="dialog__msg">{{ message }}</div>
        <div class="dialog__actions">
          <button class="btn btn--outline" @click="emit('cancel')">{{ cancelText }}</button>
          <button
            class="btn"
            :class="danger ? 'btn--danger' : 'btn--primary'"
            @click="emit('confirm')"
          >{{ confirmText }}</button>
        </div>
      </div>
    </div>
  </transition>
</template>
