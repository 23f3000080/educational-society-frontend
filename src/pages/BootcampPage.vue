<template>
  <main class="bootcamp-page">
    <!-- ========== HERO ========== -->
    <section class="hero">
      <div class="hero-grid"></div>
      <div class="container hero-inner">
        <p v-if="bootcampLoadError" class="absolute left-4 right-4 top-4 z-10 rounded-lg bg-red-950/80 px-4 py-2 text-sm text-red-100" role="alert">{{ bootcampLoadError }}</p>
        <div class="hero-copy">
          <span class="eyebrow">Educational Society · 100% Free</span>
          <h1>{{ bootcamp.title }}</h1>
          <p>{{ bootcamp.description || 'Build practical skills with focused, hands-on online sessions.' }}</p>
          <div class="hero-actions">
            <a href="#register" class="btn-primary">Register for Free</a>
            <span class="status" :class="{ closed: !registrationOpen }"><i></i> {{ registrationOpen ? 'Registrations Open' : 'Registrations Closed' }}</span>
          </div>
        </div>
        <div class="hero-card">
          <div class="free">₹0 <small>100% Free</small></div>
          <dl>
            <div><dt>Mode</dt><dd>Online</dd></div>
            <div><dt>Duration</dt><dd>{{ durationLabel }}</dd></div>
            <div><dt>Start Date</dt><dd>{{ formatDate(bootcamp.start_date) }}</dd></div>
            <div><dt>Registration</dt><dd>{{ registrationOpen ? 'Open' : 'Closed' }}</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <!-- ========== OVERVIEW (carousel on mobile) ========== -->
    <section class="section container">
      <div class="section-heading"><span>Bootcamp overview</span><h2>Practical learning. Real skills. A clear start.</h2></div>
      <div class="outcome-grid">
        <article v-for="item in learnItems" :key="item" class="feature-card"><i>✓</i><h3>{{ item }}</h3></article>
      </div>
      <!-- Carousel dots (mobile only) -->
      <div class="carousel-dots" aria-hidden="true"></div>
    </section>

    <!-- ========== CURRICULUM (carousel on mobile) ========== -->
    <section class="section dark-section">
      <div class="container">
        <div class="section-heading"><span>Curriculum</span><h2>Learn step by step</h2></div>
        <div class="timeline">
          <article v-for="(day, index) in curriculum" :key="day.day || index">
            <b>{{ String(day.day || index + 1).padStart(2, '0') }}</b>
            <div><h3>{{ day.title }}</h3><p>{{ day.description || 'Practical, guided learning with hands-on exercises.' }}</p></div>
          </article>
        </div>
        <div class="carousel-dots" aria-hidden="true"></div>
      </div>
    </section>

    <!-- ========== WHO / BENEFITS ========== -->
    <section class="section container">
      <div class="split">
        <div>
          <div class="section-heading"><span>Who can join</span><h2>Built for every beginner</h2></div>
          <ul class="check-list"><li>School students</li><li>College and diploma students</li><li>Working professionals</li><li>Career beginners and aspiring developers</li></ul>
        </div>
        <div class="benefits">
          <h3>Bootcamp benefits</h3>
          <p v-for="benefit in ['Live online learning', 'Practical coding exercises', 'Mini project experience', 'Career guidance', 'Completion certificate when enabled']" :key="benefit">✓ {{ benefit }}</p>
        </div>
      </div>
    </section>

    <!-- ========== REGISTRATION ========== -->
    <section id="register" class="section register-section">
      <div class="container form-layout">
        <div class="form-intro">
          <span>Free registration</span>
          <h2>Reserve your spot</h2>
          <p>No account or payment required. Fields marked with * are required.</p>
        </div>
        <form @submit.prevent="submit" class="registration-form" novalidate>
          <div v-if="!registrationOpen" class="closed-banner" role="alert">
            <strong>Registration Closed</strong>
            <p>{{ registrationClosedMessage }}</p>
          </div>
          <fieldset :disabled="!registrationOpen" class="registration-fields">
          <h3>Personal information</h3>
          <div class="field-grid">
            <label>Full Name *<input v-model.trim="form.full_name" :class="{invalid: errors.full_name}" autocomplete="name" /></label>
            <label>Email Address *<input v-model.trim="form.email" :class="{invalid: errors.email}" type="email" autocomplete="email" /></label>
            <label>WhatsApp Number *<input v-model.trim="form.phone" :class="{invalid: errors.phone}" type="tel" autocomplete="tel" /></label>
            <label>Age Group *<select v-model="form.age_group" :class="{invalid: errors.age_group}"><option value="">Select age group</option><option>Under 13</option><option>13-17</option><option>18-24</option><option>25-34</option><option>35+</option></select></label>
            <label>City<input v-model.trim="form.city" autocomplete="address-level2" /></label>
            <label>State<input v-model.trim="form.state" autocomplete="address-level1" /></label>
          </div>

          <h3>Education & learning</h3>
          <div class="field-grid">
            <label>Current Education Level *<select v-model="form.education_level" :class="{invalid: errors.education_level}"><option value="">Select level</option><option v-for="level in educationLevels" :key="level">{{ level }}</option></select></label>
            <label>School/College/University<input v-model.trim="form.institution_name" /></label>
            <label>Course or Degree<input v-model.trim="form.course" /></label>
            <label>Current Year of Study<input v-model.trim="form.year_of_study" /></label>
            <label>Previous Coding Experience<select v-model="form.coding_experience"><option value="">Select experience</option><option>Complete Beginner</option><option>Basic Knowledge</option><option>Intermediate</option></select></label>
            <label>Interested Learning Area<select v-model="form.interested_area"><option value="">Select interest</option><option v-for="area in interests" :key="area">{{ area }}</option></select></label>
          </div>
          <label>Why do you want to join this bootcamp?<textarea v-model.trim="form.motivation" rows="3"></textarea></label>

          <h3>How did you hear about us?</h3>
          <div class="field-grid">
            <label>Referral Source<select v-model="form.referral_source"><option value="">Select source</option><option v-for="source in sources" :key="source">{{ source }}</option></select></label>
            <label>Referral Code<input v-model.trim="form.referral_code" /></label>
          </div>

          <label v-if="form.age_group === 'Under 13' || form.age_group === '13-17'" class="consent"><input type="checkbox" v-model="form.parental_consent" /> I confirm that a parent or guardian has approved this registration.</label>
          <label class="consent"><input type="checkbox" v-model="form.terms_accepted" /> I accept the <a href="/privacy" target="_blank">Privacy Policy</a> and <a href="/terms" target="_blank">Terms &amp; Conditions</a>. *</label>
          <p v-if="errors.terms_accepted" class="field-error">{{ errors.terms_accepted }}</p>
          <label class="consent"><input type="checkbox" v-model="form.marketing_consent" /> Send me future course updates by email and WhatsApp.</label>
          <p v-if="submitError" class="submit-error">{{ submitError }}</p>
          <button class="btn-primary submit" type="submit" :disabled="submitting || !registrationOpen">{{ !registrationOpen ? 'Registration Closed' : (submitting ? 'Registering…' : 'Register for Free') }}</button>
          </fieldset>
        </form>
      </div>
    </section>

    <!-- ========== FAQ (carousel on mobile) ========== -->
    <section class="section container">
      <div class="section-heading"><span>FAQ</span><h2>Frequently asked questions</h2></div>
      <div class="faq">
        <details v-for="faq in faqs" :key="faq.question"><summary>{{ faq.question }}</summary><p>{{ faq.answer }}</p></details>
      </div>
      <div class="carousel-dots" aria-hidden="true"></div>
    </section>

    <!-- ========== FINAL CTA ========== -->
    <section class="final-cta"><h2>{{ registrationOpen ? `Ready to join ${bootcamp.title}?` : 'Registrations are currently closed' }}</h2><p>{{ registrationOpen ? 'Reserve your spot and take your next learning step today.' : 'Please check back when registration opens again.' }}</p><a :href="registrationOpen ? '#register' : undefined" class="btn-primary" :class="{ disabled: !registrationOpen }" :aria-disabled="!registrationOpen">{{ registrationOpen ? 'Register for Free' : 'Registration Closed' }}</a></section>
  </main>
</template>

<script setup>
import { computed, reactive, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../services/axios'

const route = useRoute()
const router = useRouter()
const bootcamp = ref({
  title: 'Free 7 Days Coding Bootcamp',
  slug: 'free-7-days-coding-bootcamp',
  start_date: '2026-12-09',
  whatsapp_group_link: null,
  registration_open: true,
  registration_start_date: null,
  registration_end_date: null,
  curriculum: [
    {day: 1, title: 'HTML Fundamentals'},
    {day: 2, title: 'CSS and Responsive Design'},
    {day: 3, title: 'JavaScript Basics'},
    {day: 4, title: 'Python Fundamentals'},
    {day: 5, title: 'Practical Coding Exercises'},
    {day: 6, title: 'Mini Project Development'},
    {day: 7, title: 'Career Guidance'},
  ],
})
const learnItems = computed(() => {
  const items = (bootcamp.value.curriculum || [])
    .map(item => typeof item === 'string' ? item : item?.title)
    .filter(Boolean)
  return items.length ? items : [
    'Practical coding fundamentals',
    'Hands-on exercises',
    'Mini project development',
    'Career guidance',
  ]
})
const educationLevels = ['School Student','Diploma Student','Undergraduate Student','Postgraduate Student','Graduate','Working Professional','Other']
const interests = ['Web Development','Python Programming','Data Science','Artificial Intelligence','All of the Above']
const sources = ['Instagram','YouTube','Facebook','LinkedIn','WhatsApp','Google Search','Friend or Referral','College Community','Other']
const faqs = [
  {question:'Is the bootcamp really free?', answer:'Yes. Registration and participation are completely free.'},
  {question:'Do I need coding experience?', answer:'No. The bootcamp is designed for complete beginners.'},
  {question:'Is it online or offline?', answer:'The bootcamp is delivered online.'},
  {question:'Will I get a certificate?', answer:'Certificate availability is configured by Educational Society and shown when enabled.'},
]
const form = reactive({
  full_name:'', email:'', phone:'', age_group:'', city:'', state:'', education_level:'',
  institution_name:'', course:'', year_of_study:'', coding_experience:'', interested_area:'',
  motivation:'', referral_source:'', referral_code:'', terms_accepted:false, marketing_consent:false,
  parental_consent:false,
})
const errors = reactive({})
const submitError = ref('')
const submitting = ref(false)
const bootcampLoadError = ref('')
const curriculum = computed(() => bootcamp.value.curriculum?.length ? bootcamp.value.curriculum : [])
const durationLabel = computed(() => {
  const start = bootcamp.value.start_date ? new Date(`${bootcamp.value.start_date}T00:00:00Z`) : null
  const end = bootcamp.value.end_date ? new Date(`${bootcamp.value.end_date}T00:00:00Z`) : null
  if (start && end && !Number.isNaN(start.getTime()) && !Number.isNaN(end.getTime()) && end >= start) {
    const days = Math.floor((end - start) / 86400000) + 1
    return `${days} ${days === 1 ? 'Day' : 'Days'}`
  }
  return curriculum.value.length
    ? `${curriculum.value.length} ${curriculum.value.length === 1 ? 'Session' : 'Sessions'}`
    : 'To be announced'
})
const registrationOpen = computed(() => {
  if (bootcampLoadError.value) return false
  if (!bootcamp.value.registration_open) return false
  const now = new Date()
  if (bootcamp.value.registration_start_date) {
    const start = new Date(bootcamp.value.registration_start_date)
    if (Number.isNaN(start.getTime()) === false && now < start) return false
  }
  if (bootcamp.value.registration_end_date) {
    const end = new Date(bootcamp.value.registration_end_date)
    if (Number.isNaN(end.getTime()) === false && now > end) return false
  }
  return true
})
const registrationClosedMessage = computed(() => {
  if (bootcampLoadError.value) return bootcampLoadError.value
  if (!bootcamp.value.registration_open) return 'The administrator has temporarily closed registrations.'
  if (bootcamp.value.registration_start_date && new Date() < new Date(bootcamp.value.registration_start_date)) {
    return `Registration opens on ${formatDateTime(bootcamp.value.registration_start_date)}.`
  }
  if (bootcamp.value.registration_end_date && new Date() > new Date(bootcamp.value.registration_end_date)) {
    return 'The registration deadline has passed.'
  }
  return 'Online registration is not available at the moment.'
})

function formatDate(value) {
  if (!value) return 'Not announced'
  return new Intl.DateTimeFormat('en-IN', { day:'numeric', month:'long', year:'numeric', timeZone:'UTC' }).format(new Date(`${value}T00:00:00Z`))
}
function formatDateTime(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en-IN', { day:'numeric', month:'long', year:'numeric', hour:'numeric', minute:'2-digit' }).format(date)
}
onMounted(async () => {
  const requestedSlug = typeof route.query.slug === 'string' ? route.query.slug.trim() : ''
  if (requestedSlug) {
    try {
      const { data } = await api.get(`/api/bootcamps/${encodeURIComponent(requestedSlug)}`)
      if (!data.bootcamp) throw new Error('The requested bootcamp was not found.')
      bootcamp.value = data.bootcamp
      return
    } catch (error) {
      bootcampLoadError.value = error.response?.data?.error || error.message || 'The requested bootcamp could not be loaded.'
      return
    }
  }
  try {
    const { data } = await api.get('/api/bootcamps/active')
    const activeBootcamp = data.bootcamps?.[0]
    if (activeBootcamp) {
      bootcamp.value = activeBootcamp
    } else {
      const fallback = await api.get('/api/bootcamps/free-7-days-coding-bootcamp')
      bootcamp.value = fallback.data.bootcamp
    }
  } catch (error) {
    try {
      const { data } = await api.get('/api/bootcamps/free-7-days-coding-bootcamp')
      bootcamp.value = data.bootcamp
    } catch (fallbackError) {
      bootcampLoadError.value = fallbackError.response?.data?.error || error.response?.data?.error || 'Bootcamp information could not be loaded.'
    }
  }
})
async function submit() {
  if (!registrationOpen.value) {
    submitError.value = registrationClosedMessage.value
    return
  }
  Object.keys(errors).forEach(key => delete errors[key])
  submitError.value = ''
  if (!form.terms_accepted) errors.terms_accepted = 'You must accept the Privacy Policy and Terms.'
  if (form.age_group === 'Under 13' || form.age_group === '13-17') {
    if (!form.parental_consent) errors.terms_accepted = 'Parental or guardian consent is required.'
  }
  if (Object.keys(errors).length) return
  submitting.value = true
  try {
    const payload = { ...form, utm_source: route.query.utm_source, utm_medium: route.query.utm_medium, utm_campaign: route.query.utm_campaign, utm_content: route.query.utm_content }
    const { data } = await api.post(`/api/bootcamps/${bootcamp.value.slug}/register`, payload)
    sessionStorage.setItem('bootcampRegistration', JSON.stringify(data.registration))
    window.dispatchEvent(new CustomEvent('bootcamp-registration-success'))
    if (window.gtag) window.gtag('event', 'generate_lead', { event_category:'Bootcamp', event_label:'Free 7 Days Coding Bootcamp' })
    if (window.fbq) window.fbq('track', 'Lead')
    router.push({ name:'BootcampSuccess', state:{ registration:data.registration } })
  } catch (error) {
    const fieldErrors = error.response?.data?.field_errors
    if (fieldErrors) Object.assign(errors, fieldErrors)
    submitError.value = error.response?.data?.error || 'Registration could not be completed. Please try again.'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.status.closed{color:#fecaca}.status.closed i{background:#ef4444;box-shadow:0 0 0 5px rgba(239,68,68,.12)}.registration-fields{border:0;padding:0;margin:0;min-width:0}.registration-fields:disabled{opacity:.58}.closed-banner{border:1px solid #fecaca;background:#fff1f2;color:#991b1b;border-radius:12px;padding:14px 16px;margin-bottom:18px}.closed-banner strong{display:block;font-size:16px}.closed-banner p{margin:5px 0 0}.final-cta .disabled{opacity:.72;cursor:not-allowed;pointer-events:none}
/* ===== GLOBAL PREMIUM TOKENS ===== */
.bootcamp-page {
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  --gradient-primary: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  --gradient-hero: radial-gradient(circle at 20% 30%, #0d1a3a, #050b1f 90%);
  --shadow-sm: 0 4px 12px rgba(0, 0, 0, 0.03), 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 12px 28px -8px rgba(0, 0, 0, 0.08), 0 4px 12px rgba(0, 0, 0, 0.02);
  --shadow-lg: 0 24px 48px -12px rgba(0, 0, 0, 0.15);
  --radius-lg: 24px;
  --radius-md: 16px;
  --radius-sm: 12px;
  --transition: all 0.25s cubic-bezier(0.2, 0.9, 0.4, 1);
  overflow: hidden;
  background: #f9fafc;
  color: #172033;
  font-family: var(--font-sans);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

/* ===== CONTAINER ===== */
.container {
  width: min(1200px, calc(100% - 32px));
  margin: auto;
  position: relative;
  z-index: 2;
}

/* ===== HERO ===== */
.hero {
  position: relative;
  background: var(--gradient-hero);
  color: white;
  padding: 88px 0 96px;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle at 30% 40%, rgba(96, 165, 250, 0.15) 0%, transparent 50%),
                    radial-gradient(circle at 80% 70%, rgba(167, 139, 250, 0.12) 0%, transparent 50%);
  pointer-events: none;
}

.hero-grid {
  position: absolute;
  inset: 0;
  background-image: linear-gradient(rgba(96, 165, 250, 0.06) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(96, 165, 250, 0.06) 1px, transparent 1px);
  background-size: 42px 42px;
  mask-image: radial-gradient(circle at 50% 50%, black 30%, transparent 75%);
  pointer-events: none;
}

.hero-inner {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 64px;
  align-items: center;
}

/* Eyebrow */
.eyebrow,
.section-heading span,
.form-intro > span {
  color: #67e8f9;
  text-transform: uppercase;
  font-weight: 800;
  font-size: 12px;
  letter-spacing: 0.16em;
  display: inline-block;
  background: rgba(103, 232, 249, 0.08);
  padding: 6px 14px;
  border-radius: 40px;
  backdrop-filter: blur(8px);
  border: 1px solid rgba(103, 232, 249, 0.2);
}

.hero h1 {
  font-size: clamp(44px, 7vw, 76px);
  line-height: 1.02;
  letter-spacing: -0.045em;
  margin: 18px 0 12px;
  font-weight: 800;
}

.hero h1 span {
  display: block;
  background: linear-gradient(135deg, #67a9ff, #a78bfa);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-copy > p {
  font-size: 20px;
  line-height: 1.6;
  color: #cbd5e1;
  max-width: 620px;
  margin-bottom: 8px;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 32px;
  flex-wrap: wrap;
}

/* Status pill */
.status {
  font-size: 14px;
  color: #dbeafe;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.06);
  padding: 8px 18px 8px 14px;
  border-radius: 60px;
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.status i {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 0 5px rgba(52, 211, 153, 0.15);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 5px rgba(52, 211, 153, 0.15); }
  50% { box-shadow: 0 0 0 8px rgba(52, 211, 153, 0.25); }
}

/* Hero card */
.hero-card {
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(20px);
  border-radius: var(--radius-lg);
  padding: 28px 26px;
  box-shadow: var(--shadow-lg);
  transition: var(--transition);
}

.hero-card:hover {
  border-color: rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.08);
}

.hero-card .free {
  font-size: 54px;
  font-weight: 900;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  padding-bottom: 18px;
  display: flex;
  flex-direction: column;
}

.hero-card .free small {
  font-size: 12px;
  font-weight: 600;
  color: #67e8f9;
  letter-spacing: 0.08em;
  margin-top: 4px;
  text-transform: uppercase;
}

.hero-card dl {
  margin: 10px 0 0;
}

.hero-card dl div {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.hero-card dt {
  color: #94a3b8;
  font-weight: 500;
}

.hero-card dd {
  margin: 0;
  font-weight: 700;
  color: #f1f5f9;
}

/* ===== BUTTONS ===== */
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 0;
  border-radius: 60px;
  background: var(--gradient-primary);
  color: white !important;
  text-decoration: none;
  font-weight: 700;
  font-size: 1rem;
  padding: 14px 32px;
  box-shadow: 0 18px 35px -8px rgba(37, 99, 235, 0.4);
  transition: var(--transition);
  cursor: pointer;
  letter-spacing: 0.01em;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 24px 45px -12px rgba(37, 99, 235, 0.6);
  filter: brightness(1.05);
}

.btn-primary:disabled {
  opacity: 0.65;
  cursor: not-allowed;
  transform: none;
  box-shadow: 0 8px 20px -6px rgba(37, 99, 235, 0.3);
}

/* ===== SECTIONS ===== */
.section {
  padding: 82px 0;
}

.section-heading {
  margin-bottom: 32px;
}

.section-heading h2 {
  font-size: clamp(32px, 5vw, 48px);
  letter-spacing: -0.035em;
  margin: 10px 0 0;
  font-weight: 800;
}

/* ===== OUTCOME / FEATURE CARDS ===== */
.outcome-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.feature-card {
  border: 1px solid #e9eef5;
  background: white;
  border-radius: var(--radius-md);
  padding: 24px 22px;
  transition: var(--transition);
  box-shadow: var(--shadow-sm);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.feature-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 20% 20%, rgba(37, 99, 235, 0.02), transparent 70%);
  pointer-events: none;
}

.feature-card:hover {
  border-color: #cbd5e1;
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.feature-card i {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: #e0f2fe;
  color: #2563eb;
  font-style: normal;
  font-weight: 900;
  font-size: 16px;
  margin-bottom: 16px;
  transition: var(--transition);
}

.feature-card:hover i {
  background: #dbeafe;
  transform: scale(1.05);
}

.feature-card h3 {
  font-size: 16px;
  margin: 0;
  font-weight: 600;
  line-height: 1.3;
  color: #1e293b;
}

/* ===== DARK SECTION (CURRICULUM) ===== */
.dark-section {
  background: linear-gradient(145deg, #0a1129, #101c3a);
  color: white;
  position: relative;
  overflow: hidden;
}

.dark-section::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 80% 20%, rgba(103, 232, 249, 0.05), transparent 60%);
  pointer-events: none;
}

.timeline {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  position: relative;
}

.timeline article {
  display: flex;
  gap: 18px;
  padding: 24px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(4px);
  transition: var(--transition);
}

.timeline article:hover {
  border-color: rgba(103, 232, 249, 0.3);
  background: rgba(255, 255, 255, 0.05);
  transform: translateY(-3px);
  box-shadow: 0 18px 36px -12px rgba(0, 0, 0, 0.5);
}

.timeline article b {
  color: #67e8f9;
  font-size: 22px;
  font-weight: 800;
  min-width: 38px;
  letter-spacing: -0.02em;
}

.timeline h3 {
  margin: 0;
  font-weight: 700;
  font-size: 1.05rem;
}

.timeline p {
  color: #94a3b8;
  margin: 8px 0 0;
  font-size: 0.9rem;
  line-height: 1.5;
}

/* ===== SPLIT (WHO / BENEFITS) ===== */
.split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: start;
}

.check-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.check-list li {
  border-bottom: 1px solid #e9eef5;
  padding: 18px 0;
  font-weight: 500;
  color: #334155;
  display: flex;
  align-items: center;
  gap: 12px;
}

.check-list li:before {
  content: '✓';
  color: #2563eb;
  font-weight: 900;
  background: #e0f2fe;
  width: 26px;
  height: 26px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  font-size: 14px;
  flex-shrink: 0;
}

.benefits {
  background: linear-gradient(135deg, #eef6ff, #f5f3ff);
  border-radius: var(--radius-lg);
  padding: 36px 32px;
  border: 1px solid rgba(37, 99, 235, 0.1);
  box-shadow: var(--shadow-sm);
}

.benefits h3 {
  font-size: 24px;
  margin: 0 0 16px;
  font-weight: 700;
  color: #1e1b4b;
}

.benefits p {
  padding: 10px 0;
  margin: 0;
  font-weight: 500;
  color: #334155;
  border-bottom: 1px solid rgba(0, 0, 0, 0.03);
  display: flex;
  align-items: center;
  gap: 10px;
}

.benefits p:last-child {
  border-bottom: none;
}

.benefits p::before {
  content: '✓';
  color: #2563eb;
  font-weight: 900;
}

/* ===== REGISTRATION ===== */
.register-section {
  background: #edf3ff;
  position: relative;
}

.form-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 48px;
  align-items: start;
}

.form-intro {
  position: sticky;
  top: 110px;
  align-self: start;
}

.form-intro h2 {
  font-size: 42px;
  margin: 10px 0 12px;
  letter-spacing: -0.03em;
  font-weight: 800;
}

.form-intro p {
  color: #475569;
  font-size: 1rem;
  line-height: 1.6;
}

.registration-form {
  background: white;
  border-radius: var(--radius-lg);
  padding: 36px;
  box-shadow: var(--shadow-md);
  border: 1px solid #e9eef5;
}

.registration-form h3 {
  margin: 20px 0 18px;
  font-size: 1.15rem;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.01em;
}

.registration-form h3:first-of-type {
  margin-top: 4px;
}

.field-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.registration-form label {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 16px;
  color: #1e293b;
}

.registration-form input,
.registration-form select,
.registration-form textarea {
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #dbe3ed;
  border-radius: var(--radius-sm);
  background: white;
  color: #172033;
  padding: 13px 14px;
  font: inherit;
  font-size: 0.95rem;
  transition: var(--transition);
}

.registration-form input:focus,
.registration-form select:focus,
.registration-form textarea:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
}

.registration-form .invalid {
  border-color: #dc2626;
  background: #fef2f2;
}

.consent {
  flex-direction: row !important;
  align-items: flex-start;
  gap: 12px !important;
  font-weight: 500 !important;
  font-size: 14px;
  line-height: 1.5;
  color: #334155;
}

.consent input {
  width: 18px;
  height: 18px;
  margin-top: 2px;
  flex-shrink: 0;
  accent-color: #2563eb;
}

.consent a {
  color: #2563eb;
  text-decoration: underline;
  font-weight: 600;
}

.field-error,
.submit-error {
  color: #dc2626;
  font-size: 13px;
  margin: -8px 0 12px;
}

.submit-error {
  background: #fff1f2;
  border-radius: var(--radius-sm);
  padding: 12px 16px;
  border-left: 4px solid #dc2626;
}

.submit {
  width: 100%;
  margin-top: 12px;
  border-radius: 60px;
  font-size: 1.05rem;
  padding: 16px 24px;
}

/* ===== FAQ ===== */
.faq {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.faq details {
  background: white;
  border: 1px solid #e9eef5;
  border-radius: var(--radius-md);
  padding: 18px 20px;
  transition: var(--transition);
  box-shadow: var(--shadow-sm);
}

.faq details:hover {
  border-color: #cbd5e1;
  box-shadow: var(--shadow-md);
}

.faq details[open] {
  border-color: #bfdbfe;
  background: #f8faff;
}

.faq summary {
  font-weight: 700;
  cursor: pointer;
  list-style: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1rem;
  color: #1e293b;
}

.faq summary::-webkit-details-marker {
  display: none;
}

.faq summary::after {
  content: '+';
  font-size: 22px;
  font-weight: 400;
  color: #2563eb;
  transition: var(--transition);
  line-height: 1;
}

.faq details[open] summary::after {
  content: '−';
  transform: rotate(180deg);
}

.faq p {
  color: #475569;
  margin: 12px 0 0;
  padding-top: 8px;
  border-top: 1px solid #e9eef5;
  font-size: 0.95rem;
  line-height: 1.6;
}

/* ===== FINAL CTA ===== */
.final-cta {
  text-align: center;
  color: white;
  background: var(--gradient-primary);
  padding: 80px 24px;
  position: relative;
  overflow: hidden;
}

.final-cta::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.12), transparent 60%);
  pointer-events: none;
}

.final-cta h2 {
  font-size: clamp(32px, 5vw, 44px);
  margin: 0;
  letter-spacing: -0.03em;
  font-weight: 800;
}

.final-cta p {
  color: #dbeafe;
  font-size: 1.15rem;
  max-width: 600px;
  margin: 12px auto 0;
  opacity: 0.95;
}

.final-cta .btn-primary {
  background: white !important;
  color: #1e3a8a !important;
  margin-top: 28px;
  box-shadow: 0 18px 35px -8px rgba(0, 0, 0, 0.2);
  font-weight: 800;
  border: none;
}

.final-cta .btn-primary:hover {
  box-shadow: 0 24px 45px -12px rgba(0, 0, 0, 0.3);
  transform: translateY(-2px);
}

/* ===== CAROUSEL DOTS (mobile only) ===== */
.carousel-dots {
  display: none;
  justify-content: center;
  gap: 8px;
  margin-top: 18px;
  padding: 0 8px;
}

.carousel-dots span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #cbd5e1;
  transition: var(--transition);
}

.carousel-dots span.active {
  background: #2563eb;
  width: 24px;
  border-radius: 12px;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 1024px) {
  .hero-inner {
    gap: 40px;
  }
  .outcome-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 800px) {
  .hero {
    padding: 64px 0 72px;
  }
  .hero-inner,
  .split,
  .form-layout {
    grid-template-columns: 1fr;
  }
  .hero-inner {
    gap: 32px;
  }
  .hero-card {
    max-width: none;
  }
  .outcome-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .timeline,
  .faq {
    grid-template-columns: 1fr;
  }
  .form-intro {
    position: static;
  }
  .field-grid {
    grid-template-columns: 1fr;
  }
  .registration-form {
    padding: 24px 20px;
  }
  .hero-actions {
    align-items: flex-start;
    flex-direction: column;
  }
  .section {
    padding: 56px 0;
  }
  .split {
    gap: 40px;
  }
  .benefits {
    padding: 28px 22px;
  }
  .faq {
    gap: 10px;
  }
}

@media (max-width: 600px) {
  /* Mobile carousel styles for outcome grid */
  .outcome-grid {
    display: flex;
    flex-wrap: nowrap;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    gap: 14px;
    padding-bottom: 8px;
    scrollbar-width: thin;
    scrollbar-color: #cbd5e1 #f1f5f9;
    scroll-behavior: smooth;
  }
  .outcome-grid::-webkit-scrollbar {
    height: 4px;
  }
  .outcome-grid::-webkit-scrollbar-track {
    background: #f1f5f9;
    border-radius: 8px;
  }
  .outcome-grid::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 8px;
  }
  .feature-card {
    flex: 0 0 78%;
    scroll-snap-align: start;
    padding: 20px 18px;
  }

  /* Mobile carousel styles for timeline */
  .timeline {
    display: flex;
    flex-wrap: nowrap;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    gap: 14px;
    padding-bottom: 8px;
    scrollbar-width: thin;
    scrollbar-color: #334155 #1e293b;
    scroll-behavior: smooth;
  }
  .timeline::-webkit-scrollbar {
    height: 4px;
  }
  .timeline::-webkit-scrollbar-track {
    background: #1e293b;
    border-radius: 8px;
  }
  .timeline::-webkit-scrollbar-thumb {
    background: #475569;
    border-radius: 8px;
  }
  .timeline article {
    flex: 0 0 82%;
    scroll-snap-align: start;
    padding: 20px;
  }

  /* Mobile carousel styles for FAQ */
  .faq {
    display: flex;
    flex-wrap: nowrap;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    gap: 12px;
    padding-bottom: 8px;
    scrollbar-width: thin;
    scrollbar-color: #cbd5e1 #f1f5f9;
    scroll-behavior: smooth;
  }
  .faq::-webkit-scrollbar {
    height: 4px;
  }
  .faq::-webkit-scrollbar-track {
    background: #f1f5f9;
    border-radius: 8px;
  }
  .faq::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 8px;
  }
  .faq details {
    flex: 0 0 85%;
    scroll-snap-align: start;
  }

  /* Show carousel dots on mobile */
  .carousel-dots {
    display: flex;
  }

  /* Other mobile tweaks */
  .container {
    width: min(100% - 24px, 1120px);
  }
  .hero h1 {
    font-size: 42px;
  }
  .hero-copy > p {
    font-size: 17px;
  }
  .section-heading h2 {
    font-size: 32px;
  }
  .final-cta h2 {
    font-size: 32px;
  }
  .final-cta {
    padding: 56px 20px;
  }
  .form-intro h2 {
    font-size: 34px;
  }
  .hero-card .free {
    font-size: 44px;
  }
}

@media (max-width: 400px) {
  .feature-card {
    flex: 0 0 86%;
  }
  .timeline article {
    flex: 0 0 90%;
  }
  .faq details {
    flex: 0 0 92%;
  }
}

html.dark .bootcamp-page {
  background: #0b1220;
  color: #e2e8f0;
}

html.dark .bootcamp-page .section:not(.dark-section) {
  background: #0b1220;
}

html.dark .bootcamp-page .register-section {
  background: #111b2e;
}

html.dark .bootcamp-page .section-heading h2,
html.dark .bootcamp-page .form-intro h2,
html.dark .bootcamp-page .form-intro p,
html.dark .bootcamp-page .check-list li,
html.dark .bootcamp-page .benefits h3,
html.dark .bootcamp-page .benefits p {
  color: #e2e8f0;
}

html.dark .bootcamp-page .feature-card,
html.dark .bootcamp-page .registration-form,
html.dark .bootcamp-page .faq details {
  background: #172338;
  color: #e2e8f0;
  border-color: #334155;
}

html.dark .bootcamp-page .feature-card h3,
html.dark .bootcamp-page .registration-form h3,
html.dark .bootcamp-page .faq summary {
  color: #f1f5f9;
}

html.dark .bootcamp-page .benefits {
  background: linear-gradient(135deg, #172338, #211d3b);
  border-color: #334155;
}

html.dark .bootcamp-page .registration-form label,
html.dark .bootcamp-page .consent {
  color: #cbd5e1;
}

html.dark .bootcamp-page .registration-form input,
html.dark .bootcamp-page .registration-form select,
html.dark .bootcamp-page .registration-form textarea {
  background: #0f172a;
  color: #f1f5f9;
  border-color: #475569;
}

html.dark .bootcamp-page .registration-form input::placeholder,
html.dark .bootcamp-page .registration-form textarea::placeholder {
  color: #94a3b8;
}

html.dark .bootcamp-page .faq details[open] {
  background: #1e293b;
}

html.dark .bootcamp-page .check-list li {
  border-color: #334155;
}

</style>