<template>
  <router-view />
  <!-- <GlobalLoader /> -->
  <GlobalChatbot 
    v-if="showChatbot"
    @close="showChatbot = false" title="AI Assistant"/>

  <a
    v-if="showWhatsApp"
    :href="whatsappUrl"
    target="_blank"
    rel="noopener noreferrer"
    class="whatsapp-launcher"
    aria-label="Chat with us on WhatsApp"
    title="Chat with us on WhatsApp"
  >
    <!-- Pulsing rings -->
    <span class="whatsapp-ring" aria-hidden="true"></span>
    <span class="whatsapp-ring whatsapp-ring--delay" aria-hidden="true"></span>

    <!-- Tooltip -->
    <span class="whatsapp-tooltip">Chat with us</span>

    <!-- Icon -->
    <span class="whatsapp-icon">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path fill="currentColor" d="M19.11 17.42c-.29-.15-1.71-.84-1.98-.94-.27-.1-.46-.15-.66.15-.19.29-.75.94-.92 1.13-.17.19-.34.22-.63.07-.29-.15-1.22-.45-2.33-1.44-.86-.77-1.44-1.71-1.61-2-.17-.29-.02-.45.13-.59.13-.13.29-.34.44-.51.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.51-.07-.15-.66-1.59-.9-2.18-.24-.57-.48-.49-.66-.5h-.56c-.19 0-.51.07-.78.36-.27.29-1.03 1-1.03 2.45 0 1.44 1.05 2.84 1.2 3.03.15.19 2.07 3.16 5.02 4.43.7.3 1.25.48 1.68.62.71.22 1.35.19 1.86.12.57-.09 1.71-.7 1.95-1.38.24-.68.24-1.26.17-1.38-.07-.12-.27-.19-.56-.34z"/>
        <path fill="currentColor" d="M27.2 15.5A11.2 11.2 0 0 1 10.7 25.1L5 26.7l1.66-5.56A11.2 11.2 0 1 1 27.2 15.5zm-3.1 0A8.1 8.1 0 1 0 7.9 20.2l.18.3-.98 3.28 3.36-1 .29.17a8.1 8.1 0 0 0 12.95-7.47z"/>
      </svg>
    </span>
  </a>
  
  <!-- Install Popup with advanced conditions -->
  <!-- <InstallPopup 
    v-if="shouldShowPopup"
    @close="handlePopupClose"
    @install="handleInstallSuccess"
  /> -->
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router' // If using Vue Router
// import InstallPopup from './pages/AppInstall.vue'

import GlobalChatbot from './components/base/GlobalChatbot.vue'
import GlobalLoader from './components/base/GlobalLoader.vue'

import { getAuth, startHeartbeat } from './utils/auth.js'

const route = useRoute()
const showChatbot = ref(true)
const showInstallPopup = ref(false)
const whatsappUrl = 'https://wa.me/919142125921?text=' + encodeURIComponent('Hi! I am interested in the bootcamp. Please share the details.')
const showWhatsApp = computed(() => {
  const authPaths = ['/login', '/signup', '/register', '/forgot/password']
  return !route.meta.requiresAuth
    && !authPaths.includes(route.path)
    && !route.path.startsWith('/employee/')
})


// Configuration
const POPUP_CONFIG = {
  delay: 3000, // Show after 3 seconds
  maxShows: 3, // Maximum times to show
  excludeRoutes: ['/login', '/register'], // Don't show on these routes
  includeRoutes: ['/', '/dashboard', '/courses'] // Only show on these routes (empty = all)
}

// Get popup data from localStorage
const getPopupData = () => {
  const data = localStorage.getItem('installPopupData')
  return data ? JSON.parse(data) : { seen: false, count: 0 }
}

// Update popup data
const updatePopupData = (data) => {
  localStorage.setItem('installPopupData', JSON.stringify(data))
}

// Check if popup should be shown
const shouldShowPopup = () => {
  const data = getPopupData()
  const currentRoute = route.path
  
  // Don't show if:
  // 1. Already seen (or shown too many times)
  if (data.seen || data.count >= POPUP_CONFIG.maxShows) {
    return false
  }
  
  // 2. On excluded routes
  if (POPUP_CONFIG.excludeRoutes.includes(currentRoute)) {
    return false
  }
  
  // 3. If includeRoutes is specified and current route not in it
  if (POPUP_CONFIG.includeRoutes.length > 0 && 
      !POPUP_CONFIG.includeRoutes.includes(currentRoute)) {
    return false
  }
  
  return true
}

// Mark popup as seen (permanently)
const markPopupAsSeen = () => {
  const data = getPopupData()
  updatePopupData({ ...data, seen: true })
}

// Increment popup show count
const incrementPopupCount = () => {
  const data = getPopupData()
  updatePopupData({ ...data, count: data.count + 1 })
}

// Handle popup close
const handlePopupClose = () => {
  incrementPopupCount()
  showInstallPopup.value = false
}

// Handle successful installation
const handleInstallSuccess = () => {
  // When installed, mark as seen permanently
  markPopupAsSeen()
  showInstallPopup.value = false
  console.log('App installed successfully!')
}

// Check and show popup
const checkAndShowPopup = () => {
  if (shouldShowPopup()) {
    setTimeout(() => {
      showInstallPopup.value = true
    }, POPUP_CONFIG.delay)
  }
}

// Watch for route changes (if you want to show on specific pages)
watch(() => route.path, () => {
  // Only check if popup is not already shown
  if (!showInstallPopup.value) {
    checkAndShowPopup()
  }
})

onMounted(() => {
  const { token } = getAuth()

  if (token) {
    startHeartbeat()
  }

  // Initial check
  checkAndShowPopup()
})
</script>

<style>
/* ===== WhatsApp Launcher ===== */
.whatsapp-launcher {
  position: fixed;
  left: 22px;
  bottom: 22px;
  z-index: 9999;
  width: 64px;
  height: 64px;
  display: grid;
  place-items: center;
  border-radius: 9999px;
  color: #fff;
  text-decoration: none;
  background: linear-gradient(135deg, #4ade80 0%, #25D366 45%, #128C7E 100%);
  box-shadow:
    0 10px 25px -5px rgba(18, 140, 126, 0.5),
    0 8px 16px -6px rgba(37, 211, 102, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.25);
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
              box-shadow 0.3s ease;
  will-change: transform;
}

/* Icon styling */
.whatsapp-icon {
  position: relative;
  z-index: 2;
  display: grid;
  place-items: center;
  transition: transform 0.3s ease;
}

.whatsapp-launcher svg {
  width: 36px;
  height: 36px;
  filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.15));
}

/* Hover / focus states */
.whatsapp-launcher:hover,
.whatsapp-launcher:focus-visible {
  transform: translateY(-4px) scale(1.06);
  box-shadow:
    0 16px 32px -6px rgba(18, 140, 126, 0.6),
    0 10px 20px -6px rgba(37, 211, 102, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
  outline: none;
}

.whatsapp-launcher:hover .whatsapp-icon,
.whatsapp-launcher:focus-visible .whatsapp-icon {
  transform: rotate(-8deg) scale(1.05);
}

.whatsapp-launcher:active {
  transform: translateY(-1px) scale(0.98);
}

/* Focus ring for keyboard users */
.whatsapp-launcher:focus-visible {
  outline: 3px solid rgba(37, 211, 102, 0.55);
  outline-offset: 3px;
}

/* ===== Pulsing rings ===== */
.whatsapp-ring {
  position: absolute;
  inset: 0;
  border-radius: 9999px;
  background: rgba(37, 211, 102, 0.55);
  z-index: 0;
  animation: whatsapp-ring-pulse 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.whatsapp-ring--delay {
  animation-delay: 1.2s;
}

@keyframes whatsapp-ring-pulse {
  0% {
    transform: scale(1);
    opacity: 0.7;
  }
  70% {
    transform: scale(1.7);
    opacity: 0;
  }
  100% {
    transform: scale(1.7);
    opacity: 0;
  }
}

/* ===== Tooltip ===== */
.whatsapp-tooltip {
  position: absolute;
  left: calc(100% + 14px);
  top: 50%;
  transform: translateY(-50%) translateX(-8px);
  background: #1f2937;
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.2px;
  padding: 8px 14px;
  border-radius: 10px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease, transform 0.25s ease;
  box-shadow: 0 6px 18px -4px rgba(0, 0, 0, 0.3);
  z-index: 3;
}

/* Tooltip arrow */
.whatsapp-tooltip::before {
  content: "";
  position: absolute;
  right: 100%;
  top: 50%;
  transform: translateY(-50%);
  border: 6px solid transparent;
  border-right-color: #1f2937;
}

.whatsapp-launcher:hover .whatsapp-tooltip,
.whatsapp-launcher:focus-visible .whatsapp-tooltip {
  opacity: 1;
  transform: translateY(-50%) translateX(0);
}

/* ===== Responsive ===== */
@media (max-width: 640px) {
  .whatsapp-launcher {
    left: 16px;
    bottom: 16px;
    width: 56px;
    height: 56px;
  }

  .whatsapp-launcher svg {
    width: 30px;
    height: 30px;
  }

  /* Hide tooltip on touch/small screens */
  .whatsapp-tooltip {
    display: none;
  }
}

/* Very small screens */
@media (max-width: 360px) {
  .whatsapp-launcher {
    left: 12px;
    bottom: 12px;
    width: 52px;
    height: 52px;
  }

  .whatsapp-launcher svg {
    width: 28px;
    height: 28px;
  }
}

/* ===== Accessibility ===== */
@media (prefers-reduced-motion: reduce) {
  .whatsapp-launcher,
  .whatsapp-icon,
  .whatsapp-tooltip {
    transition: none;
  }

  .whatsapp-ring {
    animation: none;
    opacity: 0.35;
  }

  .whatsapp-launcher:hover {
    transform: none;
  }
}
</style>