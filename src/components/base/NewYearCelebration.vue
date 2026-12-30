<template>
  <Transition name="new-year">
    <section
      v-if="isVisible"
      class="new-year"
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-year-title"
      aria-describedby="new-year-message"
      @keydown="handleKeydown"
    >
      <div class="new-year__backdrop" aria-hidden="true"></div>
      <canvas ref="canvas" class="new-year__canvas" aria-hidden="true"></canvas>
      <div class="new-year__grain" aria-hidden="true"></div>
      <div class="new-year__glow new-year__glow--left" aria-hidden="true"></div>
      <div class="new-year__glow new-year__glow--right" aria-hidden="true"></div>

      <div class="new-year__content">
        <p class="new-year__eyebrow">
          <span aria-hidden="true"></span>
          EDUCATIONAL SOCIETY
          <span aria-hidden="true"></span>
        </p>
        <h1 id="new-year-title" class="new-year__title">HAPPY NEW YEAR</h1>
        <p class="new-year__year" aria-label="2027">2027</p>
        <span class="new-year__rule" aria-hidden="true"></span>
        <p id="new-year-message" class="new-year__message">
          A New Beginning, A New Opportunity!
        </p>
        <button ref="continueButton" class="new-year__button" type="button" @click="closeCelebration">
          Continue to Website
          <span aria-hidden="true">→</span>
        </button>
        <p class="new-year__note">Wishing you a year of learning and possibility</p>
      </div>

      <p class="new-year__corner-note" aria-hidden="true">EST. WITH PURPOSE · 2027</p>
    </section>
  </Transition>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

const SESSION_KEY = 'educational-society-new-year-2027'
const CELEBRATION_START = '2026-12-31'
const CELEBRATION_END = '2027-01-03'
const DISPLAY_DURATION = 10_000
const colors = ['#f8d77a', '#8bd8ff', '#c3a1ff', '#ff788c', '#fff4db', '#7dffb3']

const isVisible = ref(false)
const canvas = ref(null)
const continueButton = ref(null)
let animationFrame = 0
let closeTimer = 0
let previousFocus = null
let previousBodyOverflow = ''
let previousHtmlOverflow = ''
let reducedMotion = false
let resizeHandler = null

function getIndiaDate() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]))
  return `${values.year}-${values.month}-${values.day}`
}

function shouldShowCelebration() {
  const today = getIndiaDate()
  if (today < CELEBRATION_START || today >= CELEBRATION_END) return false

  try {
    return sessionStorage.getItem(SESSION_KEY) !== 'shown'
  } catch (error) {
    console.warn('New Year celebration session storage is unavailable.', error)
    return true
  }
}

function markAsShown() {
  try {
    sessionStorage.setItem(SESSION_KEY, 'shown')
  } catch (error) {
    console.warn('Could not save the New Year celebration session state.', error)
  }
}

function closeCelebration() {
  if (!isVisible.value) return
  isVisible.value = false
  window.clearTimeout(closeTimer)
  document.body.style.overflow = previousBodyOverflow
  document.documentElement.style.overflow = previousHtmlOverflow
  previousFocus?.focus?.()
}

function handleKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault()
    closeCelebration()
  } else if (event.key === 'Tab') {
    event.preventDefault()
    continueButton.value?.focus()
  }
}

function startFireworks() {
  const element = canvas.value
  if (!element || reducedMotion) return

  const context = element.getContext('2d')
  if (!context) {
    console.warn('Canvas is unavailable; showing the New Year celebration without fireworks.')
    return
  }

  let width = 0
  let height = 0
  let lastFrame = 0
  let sinceLaunch = 0
  let launches = 0
  const rockets = []
  const particles = []
  const mobile = window.matchMedia('(max-width: 640px)').matches
  const maxParticles = mobile ? 110 : 230

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
    width = window.innerWidth
    height = window.innerHeight
    element.width = Math.round(width * ratio)
    element.height = Math.round(height * ratio)
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
  }
  resize()
  resizeHandler = resize
  window.addEventListener('resize', resizeHandler, { passive: true })

  const launch = () => {
    const targetX = width * (0.1 + Math.random() * 0.8)
    const targetY = height * (0.1 + Math.random() * 0.45)
    const startX = targetX + (Math.random() - 0.5) * width * 0.45
    rockets.push({
      x: startX,
      y: height + 14,
      startX,
      startY: height + 14,
      targetX,
      targetY,
      progress: 0,
      duration: 500 + Math.random() * 240,
      color: colors[(Math.random() * colors.length) | 0],
    })
  }

  const burst = (x, y, color) => {
    const count = mobile ? 28 + ((Math.random() * 12) | 0) : 40 + ((Math.random() * 20) | 0)
    for (let index = 0; index < count && particles.length < maxParticles; index += 1) {
      const angle = (index / count) * Math.PI * 2 + Math.random() * 0.14
      const speed = 0.7 + Math.random() * 2.8
      particles.push({
        x,
        y,
        previousX: x,
        previousY: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        lifetime: 900 + Math.random() * 700,
        color: Math.random() > 0.12 ? color : colors[(Math.random() * colors.length) | 0],
        size: 0.8 + Math.random() * 1.8,
        twinkle: Math.random() > 0.7,
      })
    }
  }

  const draw = (timestamp) => {
    if (!isVisible.value) return
    const delta = Math.min(timestamp - (lastFrame || timestamp), 32)
    lastFrame = timestamp
    sinceLaunch += delta

    context.clearRect(0, 0, width, height)
    context.save()
    context.globalCompositeOperation = 'lighter'

    if (launches === 0 || sinceLaunch >= (mobile ? 850 : 680)) {
      sinceLaunch = 0
      launches += 1
      launch()
    }

    for (let index = rockets.length - 1; index >= 0; index -= 1) {
      const rocket = rockets[index]
      rocket.progress += delta / rocket.duration
      const progress = Math.min(rocket.progress, 1)
      const eased = 1 - (1 - progress) ** 2.2
      rocket.x = rocket.startX + (rocket.targetX - rocket.startX) * eased
      rocket.y = rocket.startY + (rocket.targetY - rocket.startY) * eased
      context.beginPath()
      context.moveTo(rocket.x, rocket.y + 14)
      context.lineTo(rocket.x, rocket.y)
      context.strokeStyle = rocket.color
      context.globalAlpha = 0.8
      context.lineWidth = 2.2
      context.shadowColor = rocket.color
      context.shadowBlur = 14
      context.stroke()
      // Glow trail
      context.beginPath()
      context.arc(rocket.x, rocket.y, 2, 0, Math.PI * 2)
      context.fillStyle = rocket.color
      context.globalAlpha = 0.9
      context.fill()
      if (progress >= 1) {
        burst(rocket.x, rocket.y, rocket.color)
        rockets.splice(index, 1)
      }
    }

    context.shadowBlur = 0
    for (let index = particles.length - 1; index >= 0; index -= 1) {
      const particle = particles[index]
      particle.previousX = particle.x
      particle.previousY = particle.y
      particle.x += particle.vx * (delta / 16)
      particle.y += particle.vy * (delta / 16)
      particle.vy += 0.028 * (delta / 16)
      particle.vx *= 0.991
      particle.vy *= 0.991
      particle.life += delta
      if (particle.life >= particle.lifetime) {
        particles.splice(index, 1)
        continue
      }
      const lifeRatio = particle.life / particle.lifetime
      let alpha = 1 - lifeRatio
      if (particle.twinkle) {
        alpha *= 0.6 + Math.sin(particle.life * 0.02 + particle.x) * 0.4
      }
      context.globalAlpha = Math.max(alpha, 0)
      context.strokeStyle = particle.color
      context.fillStyle = particle.color
      context.lineWidth = particle.size * 0.75
      context.beginPath()
      context.moveTo(particle.previousX, particle.previousY)
      context.lineTo(particle.x, particle.y)
      context.stroke()
      context.beginPath()
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
      context.fill()
    }

    context.restore()
    animationFrame = window.requestAnimationFrame(draw)
  }

  animationFrame = window.requestAnimationFrame(draw)
}

onMounted(async () => {
  if (!shouldShowCelebration()) return

  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  previousFocus = document.activeElement
  previousBodyOverflow = document.body.style.overflow
  previousHtmlOverflow = document.documentElement.style.overflow
  markAsShown()
  document.body.style.overflow = 'hidden'
  document.documentElement.style.overflow = 'hidden'
  isVisible.value = true
  closeTimer = window.setTimeout(closeCelebration, DISPLAY_DURATION)
  await nextTick()
  continueButton.value?.focus()
  startFireworks()
})

onBeforeUnmount(() => {
  window.clearTimeout(closeTimer)
  window.cancelAnimationFrame(animationFrame)
  if (resizeHandler) window.removeEventListener('resize', resizeHandler)
  if (isVisible.value) {
    document.body.style.overflow = previousBodyOverflow
    document.documentElement.style.overflow = previousHtmlOverflow
  }
})
</script>

<style scoped>
.new-year {
  --gold: #f5d783;
  --gold-light: #fff4cf;
  --gold-dark: #b9863f;
  position: fixed;
  z-index: 10000;
  inset: 0;
  display: grid;
  place-items: center;
  overflow: hidden;
  isolation: isolate;
  color: #fffaf0;
  background: #060a16;
  text-align: center;
  -webkit-tap-highlight-color: transparent;
}

.new-year__backdrop,
.new-year__grain,
.new-year__canvas,
.new-year__glow {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.new-year__backdrop {
  z-index: -3;
  background:
    radial-gradient(ellipse at 50% 45%, rgba(44, 48, 95, 0.6), transparent 52%),
    radial-gradient(ellipse at 12% 85%, rgba(120, 60, 105, 0.22), transparent 42%),
    radial-gradient(ellipse at 90% 15%, rgba(30, 100, 145, 0.24), transparent 38%),
    radial-gradient(ellipse at 70% 80%, rgba(80, 40, 120, 0.18), transparent 40%),
    linear-gradient(145deg, #0a1024 0%, #080a17 50%, #110d22 100%);
}

.new-year__canvas {
  z-index: -1;
}

.new-year__grain {
  z-index: 0;
  opacity: 0.12;
  background-image: radial-gradient(rgba(255, 255, 255, 0.5) 0.6px, transparent 0.6px);
  background-size: 4px 4px;
  mask-image: linear-gradient(transparent, #000 15%, #000 85%, transparent);
  -webkit-mask-image: linear-gradient(transparent, #000 15%, #000 85%, transparent);
}

.new-year__glow {
  z-index: 0;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.35;
  animation: new-year-float 8s ease-in-out infinite alternate;
}

.new-year__glow--left {
  inset: auto auto 5% -15%;
  width: 55vw;
  height: 55vw;
  max-width: 420px;
  max-height: 420px;
  background: radial-gradient(circle, rgba(245, 215, 131, 0.35), transparent 70%);
}

.new-year__glow--right {
  inset: 10% -15% auto auto;
  width: 50vw;
  height: 50vw;
  max-width: 380px;
  max-height: 380px;
  background: radial-gradient(circle, rgba(139, 216, 255, 0.28), transparent 70%);
  animation-delay: -4s;
  animation-duration: 10s;
}

.new-year__content {
  position: relative;
  z-index: 1;
  display: flex;
  width: min(760px, 100%);
  flex-direction: column;
  align-items: center;
  padding: 40px 28px;
  animation: new-year-arrive 1s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.new-year__eyebrow {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0 0 26px;
  color: rgba(246, 224, 169, 0.85);
  font: 600 0.7rem/1.2 system-ui, -apple-system, sans-serif;
  letter-spacing: 0.3em;
  text-transform: uppercase;
}

.new-year__eyebrow span {
  width: 24px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold));
}

.new-year__eyebrow span:last-child {
  transform: rotate(180deg);
}

.new-year__title {
  margin: 0;
  color: #f8edcc;
  font: 500 clamp(1.1rem, 3.4vw, 1.6rem)/1.3 Georgia, 'Times New Roman', serif;
  letter-spacing: clamp(0.22em, 1.4vw, 0.45em);
  text-indent: 0.45em;
  text-shadow: 0 0 32px rgba(245, 215, 131, 0.25);
}

.new-year__year {
  margin: -2px 0 0;
  background: linear-gradient(180deg, #fff8e1 4%, #f5d783 45%, #b9863f 100%);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  font: 500 clamp(7rem, 21vw, 13.5rem)/0.95 Georgia, 'Times New Roman', serif;
  letter-spacing: -0.08em;
  padding-right: 0.08em;
  filter: drop-shadow(0 12px 42px rgba(244, 194, 93, 0.22));
  animation: new-year-year-glow 4s ease-in-out infinite alternate;
}

.new-year__rule {
  width: 64px;
  height: 1px;
  margin: 26px 0 22px;
  background: linear-gradient(90deg, transparent, #e6bf6e, transparent);
  position: relative;
}

.new-year__rule::after {
  content: '';
  position: absolute;
  top: -2px;
  left: 50%;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--gold);
  transform: translateX(-50%);
  box-shadow: 0 0 12px rgba(245, 215, 131, 0.8);
}

.new-year__message {
  margin: 0;
  color: rgba(255, 249, 235, 0.92);
  font: 400 clamp(1.05rem, 2.9vw, 1.42rem)/1.55 Georgia, 'Times New Roman', serif;
  letter-spacing: 0.03em;
  max-width: 28ch;
}

.new-year__button {
  display: inline-flex;
  min-height: 54px;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 40px;
  padding: 0 28px;
  border: 1px solid rgba(248, 224, 165, 0.55);
  border-radius: 999px;
  color: #fff8e9;
  background: linear-gradient(135deg, rgba(246, 218, 154, 0.18), rgba(185, 140, 70, 0.1));
  box-shadow: 0 0 38px rgba(240, 198, 112, 0.1), inset 0 1px rgba(255, 255, 255, 0.12);
  font: 600 0.92rem/1 system-ui, -apple-system, sans-serif;
  letter-spacing: 0.03em;
  cursor: pointer;
  transition: background 200ms ease, border-color 200ms ease, transform 200ms ease, box-shadow 200ms ease;
  position: relative;
  overflow: hidden;
}

.new-year__button::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.15), transparent 50%);
  opacity: 0;
  transition: opacity 200ms ease;
}

.new-year__button:hover::before {
  opacity: 1;
}

.new-year__button:hover {
  transform: translateY(-2px);
  border-color: rgba(255, 238, 193, 0.9);
  background: linear-gradient(135deg, rgba(246, 218, 154, 0.3), rgba(185, 140, 70, 0.2));
  box-shadow: 0 10px 40px rgba(240, 198, 112, 0.2), inset 0 1px rgba(255, 255, 255, 0.18);
}

.new-year__button:active {
  transform: translateY(0);
}

.new-year__button:focus-visible {
  outline: 2px solid #fff3c9;
  outline-offset: 4px;
}

.new-year__button span {
  color: var(--gold);
  font-size: 1.25rem;
  transition: transform 200ms ease;
  position: relative;
}

.new-year__button:hover span {
  transform: translateX(4px);
}

.new-year__note {
  margin: 22px 0 0;
  color: rgba(237, 232, 224, 0.5);
  font: 400 0.72rem/1.5 system-ui, -apple-system, sans-serif;
  letter-spacing: 0.06em;
}

.new-year__corner-note {
  position: absolute;
  right: max(24px, env(safe-area-inset-right));
  bottom: max(22px, env(safe-area-inset-bottom));
  left: max(24px, env(safe-area-inset-left));
  z-index: 1;
  margin: 0;
  color: rgba(246, 224, 169, 0.38);
  font: 500 0.58rem/1.2 system-ui, -apple-system, sans-serif;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.new-year-enter-active,
.new-year-leave-active {
  transition: opacity 500ms cubic-bezier(0.4, 0, 0.2, 1);
}

.new-year-enter-from,
.new-year-leave-to {
  opacity: 0;
}

@keyframes new-year-arrive {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes new-year-year-glow {
  from {
    filter: drop-shadow(0 12px 42px rgba(244, 194, 93, 0.18));
  }
  to {
    filter: drop-shadow(0 12px 52px rgba(244, 194, 93, 0.32));
  }
}

@keyframes new-year-float {
  from {
    transform: translate(0, 0) scale(1);
  }
  to {
    transform: translate(4%, -4%) scale(1.08);
  }
}

/* Tablet */
@media (max-width: 768px) {
  .new-year__content {
    padding: 36px 24px;
  }

  .new-year__button {
    min-height: 50px;
    padding: 0 24px;
    font-size: 0.88rem;
  }
}

/* Mobile */
@media (max-width: 480px) {
  .new-year__content {
    padding: 32px 20px;
    width: 100%;
  }

  .new-year__eyebrow {
    margin-bottom: 20px;
    font-size: 0.6rem;
    letter-spacing: 0.24em;
    gap: 10px;
  }

  .new-year__eyebrow span {
    width: 16px;
  }

  .new-year__title {
    font-size: clamp(0.95rem, 4.2vw, 1.15rem);
    letter-spacing: 0.22em;
    text-indent: 0.22em;
  }

  .new-year__year {
    font-size: clamp(6.4rem, 28vw, 8.5rem);
  }

  .new-year__rule {
    margin-top: 20px;
    margin-bottom: 16px;
    width: 52px;
  }

  .new-year__message {
    font-size: 1rem;
    max-width: 24ch;
  }

  .new-year__button {
    margin-top: 32px;
    min-height: 50px;
    padding: 0 24px;
    font-size: 0.85rem;
    gap: 10px;
    width: 100%;
    max-width: 280px;
  }

  .new-year__note {
    font-size: 0.68rem;
    margin-top: 18px;
  }

  .new-year__corner-note {
    font-size: 0.52rem;
    letter-spacing: 0.18em;
    bottom: max(16px, env(safe-area-inset-bottom));
  }

  .new-year__glow--left,
  .new-year__glow--right {
    opacity: 0.25;
  }
}

/* Small mobile */
@media (max-width: 360px) {
  .new-year__year {
    font-size: clamp(5.8rem, 30vw, 7rem);
  }

  .new-year__content {
    padding: 24px 16px;
  }

  .new-year__title {
    font-size: 0.85rem;
    letter-spacing: 0.18em;
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .new-year__content {
    animation: none;
  }

  .new-year__year {
    animation: none;
  }

  .new-year__glow {
    animation: none;
  }

  .new-year__button,
  .new-year__button span {
    transition: none;
  }

  .new-year-enter-active,
  .new-year-leave-active {
    transition: none;
  }
}
</style>