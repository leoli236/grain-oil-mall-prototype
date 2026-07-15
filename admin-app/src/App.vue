<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TabBar from './components/TabBar.vue'
import ToastHost from './components/ToastHost.vue'

const route = useRoute()
const showTab = computed(() => route.meta && route.meta.tab)
</script>

<template>
  <div class="app-shell">
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
    <TabBar v-if="showTab" />
    <ToastHost />
  </div>
</template>

<style>
.app-shell {
  max-width: var(--content-max-width);
  margin: 0 auto;
  min-height: 100vh;
  position: relative;
  background: var(--color-bg);
  overflow-x: hidden;
}
</style>
