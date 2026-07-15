<script setup>
import { useRouter } from 'vue-router'
defineProps({
  title: { type: String, default: '' },
  back: { type: Boolean, default: false },
  solid: { type: Boolean, default: true }
})
const router = useRouter()
function goBack() {
  if (window.history.length > 1) router.back()
  else router.push({ name: 'dashboard' })
}
</script>

<template>
  <header class="navbar" :class="{ solid }">
    <div class="navbar__back" @click="back && goBack()">
      <span v-if="back">‹</span>
    </div>
    <div class="navbar__title">{{ title }}</div>
    <div class="navbar__right">
      <slot name="right" />
    </div>
  </header>
</template>
