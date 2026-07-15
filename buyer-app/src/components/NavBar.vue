<template>
  <header class="navbar" :class="{ solid }">
    <div class="navbar__back" v-if="showBack" @click="goBack">‹</div>
    <div class="navbar__title">{{ title }}</div>
    <div class="navbar__right"><slot name="right" /></div>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router'
const props = defineProps({
  title: { type: String, default: '' },
  showBack: { type: Boolean, default: true },
  solid: { type: Boolean, default: true }
})
const router = useRouter()
function goBack() {
  if (window.history.length > 1) router.back()
  else router.push('/')
}
</script>
