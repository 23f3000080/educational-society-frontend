import './polyfills'
import { createApp } from 'vue'
import { MotionPlugin } from '@vueuse/motion'
import App from './App.vue'
import router from './router'
import './tailwind.css'
import '@fortawesome/fontawesome-free/css/all.css'
import './style.css'
import { inject } from '@vercel/analytics'
import { initializeDarkMode } from './utils/theme.js'

inject()
initializeDarkMode()

const app = createApp(App)
app.use(router)
app.use(MotionPlugin)
app.mount('#app-root')

// Signal the Quantum Portal loader to exit
if (typeof window.__ES_APP_READY__ === 'function') {
  window.__ES_APP_READY__()
}