import { createSSRApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { initStores } from './store'

export function createApp() {
  const app = createSSRApp(App)
  app.use(createPinia())
  initStores()
  return { app }
}
