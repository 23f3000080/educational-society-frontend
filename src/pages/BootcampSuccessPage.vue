<template>
  <main class="success-page">
    <div class="success-card">
      <div class="celebration-burst" aria-hidden="true">
        <span class="party-popper party-popper-left">🎉</span>
        <span class="party-popper party-popper-right">🎉</span>
        <i
          v-for="piece in celebrationPieces"
          :key="piece.id"
          class="celebration-piece"
          :style="piece.style"
        ></i>
      </div>
      <div class="success-icon">✓</div>
      <span>Registration confirmed</span>
      <h1>Registration Successful!</h1>
      <p>Thank you, <strong>{{ registration.full_name }}</strong>. Your bootcamp spot is reserved.</p>
      <dl>
        <div><dt>Registration number</dt><dd>{{ registration.registration_number }}</dd></div>
        <div><dt>Bootcamp</dt><dd>{{ registration.bootcamp_name }}</dd></div>
        <div><dt>Start date</dt><dd>{{ formatDate(registration.start_date) }}</dd></div>
        <div><dt>Duration</dt><dd>{{ registration.duration || '7 Days' }}</dd></div>
        <div><dt>Confirmation email</dt><dd>{{ registration.email_sent ? 'Sent successfully' : 'Queued — admin can retry' }}</dd></div>
      </dl>
      <div class="success-actions">
        <a v-if="registration.whatsapp_group_link" :href="registration.whatsapp_group_link" target="_blank" rel="noopener" class="btn-primary">Join WhatsApp Community</a>
        <button type="button" @click="addToGoogleCalendar">Add to Google Calendar</button>
        <router-link to="/courses">Explore Our Courses</router-link>
        <button type="button" @click="share">Share with Friends</button>
      </div>
    </div>
  </main>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const celebrationColors = ['#6366f1', '#22d3ee', '#f59e0b', '#f472b6', '#34d399']
const celebrationPieces = Array.from({ length: 24 }, (_, index) => {
  const angle = (index / 24) * Math.PI * 2
  const distance = 76 + (index % 4) * 24
  return {
    id: index,
    style: {
      '--x': `${Math.cos(angle) * distance}px`,
      '--y': `${Math.sin(angle) * distance - 44}px`,
      '--rotation': `${index * 67}deg`,
      '--delay': `${(index % 6) * 35}ms`,
      '--color': celebrationColors[index % celebrationColors.length],
    },
  }
})

const registration = ref({})
onMounted(() => {
  const stored = sessionStorage.getItem('bootcampRegistration')
  if (stored) {
    try {
      registration.value = JSON.parse(stored)
    } catch {
      sessionStorage.removeItem('bootcampRegistration')
    }
  }
})
function formatDate(value) {
  if (!value) return 'To be announced'
  return new Intl.DateTimeFormat('en-IN', {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(`${value}T00:00:00Z`))
}
function getEventDates() {
  const start = registration.value.start_date
    ? new Date(`${registration.value.start_date}T00:00:00Z`)
    : new Date('2026-12-09T00:00:00Z')
  const end = new Date(start)
  end.setUTCDate(end.getUTCDate() + 7)
  const toGoogleDate = date => date.toISOString().slice(0, 10).replaceAll('-', '')
  return `${toGoogleDate(start)}/${toGoogleDate(end)}`
}
function addToGoogleCalendar() {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: registration.value.bootcamp_name || 'Free 7 Days Coding Bootcamp',
    dates: getEventDates(),
    details: 'Join Educational Society for a free, beginner-friendly online coding bootcamp. Visit https://www.educationalsociety.in/bootcamp for details.',
    location: 'Online',
  })
  window.open(`https://calendar.google.com/calendar/render?${params.toString()}`, '_blank', 'noopener,noreferrer')
}
async function share() {
  if (navigator.share) await navigator.share({title:'Free 7 Days Coding Bootcamp', text:'Join this free coding bootcamp!', url:window.location.origin + '/bootcamp'})
  else await navigator.clipboard?.writeText(window.location.origin + '/bootcamp')
}
</script>

<style scoped>
/* ===== PREMIUM GLOBAL TOKENS ===== */
.success-page {
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  --gradient-primary: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  --shadow-sm: 0 4px 12px rgba(0, 0, 0, 0.03), 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 12px 28px -8px rgba(0, 0, 0, 0.08), 0 4px 12px rgba(0, 0, 0, 0.02);
  --shadow-lg: 0 32px 80px -20px rgba(30, 64, 175, 0.18), 0 8px 24px rgba(0, 0, 0, 0.02);
  --radius-xl: 32px;
  --radius-lg: 24px;
  --radius-md: 16px;
  --radius-sm: 12px;
  --transition: all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1);
  min-height: 100vh;
  background: radial-gradient(circle at 20% 30%, #eef4ff, #f8f7ff 90%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 20px;
  font-family: var(--font-sans);
  color: #172033;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  position: relative;
  overflow: hidden;
}

/* subtle background decoration */
.success-page::before {
  content: '';
  position: absolute;
  top: -20%;
  right: -10%;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(37, 99, 235, 0.04) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.success-page::after {
  content: '';
  position: absolute;
  bottom: -15%;
  left: -10%;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(124, 58, 237, 0.04) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

/* ===== PREMIUM SUCCESS CARD ===== */
.success-card {
  width: min(720px, 100%);
  background: white;
  border-radius: var(--radius-xl);
  padding: 52px 48px;
  text-align: center;
  box-shadow: var(--shadow-lg);
  border: 1px solid rgba(255, 255, 255, 0.8);
  position: relative;
  z-index: 2;
  backdrop-filter: blur(10px);
  transition: var(--transition);
}

.celebration-burst {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 3;
}

.party-popper {
  position: absolute;
  top: 42px;
  font-size: 30px;
  line-height: 1;
  animation: popper-fire 700ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

.party-popper-left {
  left: calc(50% - 118px);
  transform: rotate(-24deg);
}

.party-popper-right {
  right: calc(50% - 118px);
  transform: rotate(24deg) scaleX(-1);
  animation-delay: 100ms;
}

.celebration-piece {
  position: absolute;
  top: 92px;
  left: 50%;
  width: 8px;
  height: 12px;
  border-radius: 2px;
  background: var(--color);
  opacity: 0;
  animation: confetti-burst 1.5s cubic-bezier(0.16, 1, 0.3, 1) var(--delay) both;
}

@keyframes popper-fire {
  0% { opacity: 0; scale: 0.4; }
  65% { opacity: 1; scale: 1.2; }
  100% { opacity: 1; scale: 1; }
}

@keyframes confetti-burst {
  0% { opacity: 0; transform: translate(-50%, -50%) scale(0.3) rotate(0); }
  12% { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--x), var(--y)) scale(1) rotate(var(--rotation)); }
}

.success-card:hover {
  box-shadow: 0 40px 90px -20px rgba(30, 64, 175, 0.22), 0 8px 24px rgba(0, 0, 0, 0.03);
  transform: translateY(-2px);
}

/* success icon */
.success-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 20px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #dcfce7, #bbf7d0);
  color: #16a34a;
  font-size: 40px;
  font-weight: 900;
  box-shadow: 0 12px 28px -8px rgba(22, 163, 74, 0.25);
  transition: var(--transition);
  animation: iconPop 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

@keyframes iconPop {
  0% { transform: scale(0.6); opacity: 0; }
  70% { transform: scale(1.05); }
  100% { transform: scale(1); opacity: 1; }
}

.success-card > span {
  text-transform: uppercase;
  color: #2563eb;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.14em;
  display: inline-block;
  background: rgba(37, 99, 235, 0.06);
  padding: 6px 16px;
  border-radius: 40px;
  border: 1px solid rgba(37, 99, 235, 0.1);
  margin-bottom: 12px;
}

.success-card h1 {
  font-size: 44px;
  margin: 8px 0 12px;
  font-weight: 800;
  letter-spacing: -0.035em;
  line-height: 1.1;
  background: linear-gradient(135deg, #0f172a, #1e3a8a);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.success-card > p {
  font-size: 1.05rem;
  color: #475569;
  max-width: 560px;
  margin: 0 auto 8px;
  line-height: 1.6;
}

.success-card > p strong {
  color: #1e293b;
  font-weight: 700;
}

/* details list */
.success-card dl {
  text-align: left;
  background: #f8fafc;
  border-radius: var(--radius-md);
  padding: 8px 24px;
  margin: 28px 0;
  border: 1px solid #e9eef5;
  box-shadow: var(--shadow-sm);
}

.success-card dl div {
  display: grid;
  grid-template-columns: 200px 1fr;
  border-bottom: 1px solid #e9eef5;
  padding: 14px 0;
  align-items: center;
  gap: 12px;
}

.success-card dl div:last-child {
  border-bottom: none;
}

.success-card dt {
  color: #64748b;
  font-weight: 500;
  font-size: 0.95rem;
}

.success-card dd {
  font-weight: 700;
  margin: 0;
  color: #1e293b;
  font-size: 0.95rem;
  word-break: break-word;
}

/* ===== PREMIUM ACTIONS ===== */
.success-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 8px;
}

.success-actions > * {
  min-height: 52px;
  border: 1px solid #dbe3ed;
  border-radius: var(--radius-sm);
  background: white;
  color: #1e293b !important;
  text-decoration: none;
  display: grid;
  place-items: center;
  font-weight: 700;
  padding: 12px 16px;
  font-size: 0.95rem;
  transition: var(--transition);
  cursor: pointer;
  letter-spacing: 0.01em;
  box-sizing: border-box;
}

.success-actions > *:hover {
  border-color: #bfdbfe;
  background: #f8faff;
  box-shadow: 0 8px 20px -8px rgba(37, 99, 235, 0.15);
  transform: translateY(-1px);
}

.success-actions .btn-primary {
  background: var(--gradient-primary) !important;
  color: white !important;
  border: 0;
  box-shadow: 0 16px 32px -8px rgba(37, 99, 235, 0.4);
}

.success-actions .btn-primary:hover {
  box-shadow: 0 24px 44px -10px rgba(37, 99, 235, 0.55);
  filter: brightness(1.05);
  transform: translateY(-2px);
}

/* ===== RESPONSIVE ===== */
@media (max-width: 640px) {
  .success-page {
    padding: 24px 14px;
    align-items: flex-start;
  }
  .success-card {
    padding: 32px 20px;
    border-radius: var(--radius-lg);
    margin-top: 16px;
  }
  .success-icon {
    width: 68px;
    height: 68px;
    font-size: 32px;
    margin-bottom: 16px;
  }
  .success-card h1 {
    font-size: 32px;
  }
  .success-card > p {
    font-size: 0.98rem;
  }
  .success-card dl {
    padding: 4px 16px;
    margin: 20px 0;
  }
  .success-card dl div {
    grid-template-columns: 1fr;
    gap: 4px;
    padding: 12px 0;
  }
  .success-card dt {
    font-size: 0.82rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: #94a3b8;
  }
  .success-card dd {
    font-size: 1rem;
    font-weight: 700;
  }
  .success-actions {
    grid-template-columns: 1fr;
    gap: 10px;
  }
  .success-actions > * {
    min-height: 48px;
    font-size: 0.92rem;
  }
}

@media (max-width: 380px) {
  .success-card {
    padding: 24px 16px;
  }
  .success-card h1 {
    font-size: 28px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .party-popper,
  .celebration-piece { animation: none; }
  .celebration-piece { display: none; }
}

html.dark .success-page {
  background: radial-gradient(circle at 20% 30%, #172338, #0b1220 90%);
  color: #e2e8f0;
}

html.dark .success-page .success-card {
  background: #172338;
  color: #e2e8f0;
  border-color: #334155;
  box-shadow: 0 32px 80px -20px rgba(0, 0, 0, 0.55);
}

html.dark .success-page .success-card h1 {
  background: none;
  color: #f8fafc;
  -webkit-text-fill-color: #f8fafc;
}

html.dark .success-page .success-card > p,
html.dark .success-page .success-card > p strong {
  color: #cbd5e1;
}

html.dark .success-page .success-card dl {
  background: #0f172a;
  border-color: #334155;
}

html.dark .success-page .success-card dl div {
  border-color: #334155;
}

html.dark .success-page .success-card dt {
  color: #94a3b8;
}

html.dark .success-page .success-card dd {
  color: #f1f5f9;
}

html.dark .success-page .success-actions > * {
  background: #0f172a;
  color: #e2e8f0 !important;
  border-color: #475569;
}

html.dark .success-page .success-actions > *:hover {
  background: #1e293b;
}

html.dark .success-page .success-actions .btn-primary {
  background: var(--gradient-primary) !important;
  color: #fff !important;
  border: 0;
}

</style>