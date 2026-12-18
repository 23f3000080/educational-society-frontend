<template>
  <main class="bootcamp-page">
    <!-- ========== ANNOUNCEMENT BAR ========== -->
    <div class="announcement-bar">
      <div class="marquee">
        <span>🎉 Free 7-Day Coding Bootcamp</span><span>•</span>
        <span>🚀 100% Free Registration</span><span>•</span>
        <span>💼 Career Guidance Included</span><span>•</span>
        <span>🎓 Certificate on Completion</span><span>•</span>
        <span>🎉 Free 7-Day Coding Bootcamp</span><span>•</span>
        <span>🚀 100% Free Registration</span><span>•</span>
        <span>💼 Career Guidance Included</span><span>•</span>
        <span>🎓 Certificate on Completion</span>
      </div>
    </div>

    <!-- ========== HERO ========== -->
    <section class="hero">
      <div class="hero-glow hero-glow-1"></div>
      <div class="hero-glow hero-glow-2"></div>
      <div class="hero-grid-bg"></div>

      <div class="container hero-inner">
        <p v-if="bootcampLoadError" class="error-banner" role="alert">{{ bootcampLoadError }}</p>

        <div class="hero-content">
          <div class="hero-badge">
            <span class="badge-dot"></span>
            Educational Society · 100% Free
          </div>

          <h1 class="hero-title">
            <span class="title-line-1">Master Coding in</span>
            <span class="title-line-2">7 Days. <em>Free.</em></span>
          </h1>

          <p class="hero-subtitle">
            {{ bootcamp.description || 'Join our intensive bootcamp and build real-world projects with expert mentors. No prior experience needed.' }}
          </p>

          <!-- ⏱️ COUNTDOWN -->
          <div class="countdown-wrapper" v-if="registrationOpen">
            <p class="countdown-label">
              <span class="pulse-dot"></span>
              Registration closes in
            </p>
            <div class="countdown" role="timer" aria-live="polite">
              <div class="countdown-item"><div class="countdown-value">{{ countdown.days }}</div><div class="countdown-unit">Days</div></div>
              <div class="countdown-sep">:</div>
              <div class="countdown-item"><div class="countdown-value">{{ countdown.hours }}</div><div class="countdown-unit">Hours</div></div>
              <div class="countdown-sep">:</div>
              <div class="countdown-item"><div class="countdown-value">{{ countdown.minutes }}</div><div class="countdown-unit">Mins</div></div>
              <div class="countdown-sep">:</div>
              <div class="countdown-item"><div class="countdown-value">{{ countdown.seconds }}</div><div class="countdown-unit">Secs</div></div>
            </div>
          </div>

          <div class="hero-cta-group">
            <a href="#register" class="btn-hero-primary">
              <span>Reserve My Free Seat</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <button class="btn-hero-secondary" @click="scrollToCurriculum">
              View Curriculum
            </button>
          </div>

          <div class="hero-social-proof">
            <div class="avatar-stack">
              <img src="https://i.pravatar.cc/80?img=1" alt="Learner" />
              <img src="https://i.pravatar.cc/80?img=5" alt="Learner" />
              <img src="https://i.pravatar.cc/80?img=8" alt="Learner" />
              <img src="https://i.pravatar.cc/80?img=12" alt="Learner" />
              <span class="avatar-more">+2k</span>
            </div>
            <div class="proof-text">
              <div class="proof-stars">★★★★★</div>
              <p>Free learning <strong>for beginners</strong></p>
            </div>
          </div>
        </div>

        <!-- HERO VISUAL -->
        <div class="hero-visual">
          <div class="visual-card">
            <div class="visual-card-header">
              <div class="window-dots"><span></span><span></span><span></span></div>
              <span class="window-title">bootcamp.js</span>
            </div>
            <pre class="code-block"><code><span class="code-keyword">const</span> <span class="code-var">bootcamp</span> = {
  <span class="code-prop">price</span>: <span class="code-num">0</span>,
  <span class="code-prop">duration</span>: <span class="code-str">'{{ durationLabel }}'</span>,
  <span class="code-prop">mode</span>: <span class="code-str">'Online'</span>,
  <span class="code-prop">start</span>: <span class="code-str">'{{ formatDate(bootcamp.start_date) }}'</span>,
  <span class="code-prop">skills</span>: [<span class="code-str">'HTML'</span>, <span class="code-str">'CSS'</span>, <span class="code-str">'JS'</span>]
};

<span class="code-fn">enroll</span>(<span class="code-var">bootcamp</span>); <span class="code-comment">// 🚀 start!</span></code></pre>
          </div>
          
          <div class="floating-badge badge-top">
            <div class="badge-icon-wrapper">🎓</div>
            <div class="badge-text">
              <strong>Certificate</strong>
              <small>On completion</small>
            </div>
          </div>
          <div class="floating-badge badge-bottom">
            <div class="badge-icon-wrapper">💰</div>
            <div class="badge-text">
              <strong>₹0</strong>
              <small>100% Free</small>
            </div>
          </div>
        </div>
      </div>

      <!-- STATS -->
      <div class="stats-strip">
        <div class="container stats-grid">
          <div class="stat-item"><div class="stat-value">{{ curriculum.length }}</div><div class="stat-label">Sessions</div></div>
          <div class="stat-item"><div class="stat-value">₹0</div><div class="stat-label">Cost</div></div>
          <div class="stat-item"><div class="stat-value">100%</div><div class="stat-label">Online</div></div>
          <div class="stat-item"><div class="stat-value">Free</div><div class="stat-label">Registration</div></div>
        </div>
      </div>
    </section>

    <!-- ========== WHY JOIN (Bento Grid) ========== -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow-light">Why join us</span>
          <h2>Everything you need to <em>level up</em></h2>
          <p class="section-desc">Practical, hands-on learning designed for beginners who want real results.</p>
        </div>

        <!-- Mobile Carousel -->
        <div class="carousel-mobile only-mobile">
          <article v-for="(item, idx) in whyItems" :key="item.title" class="bento-card" :style="{ '--i': idx }">
            <div class="bento-icon">{{ item.icon }}</div>
            <div class="bento-content">
              <h3>{{ item.title }}</h3>
              <p>{{ item.desc }}</p>
            </div>
          </article>
        </div>

        <!-- Desktop Bento Grid -->
        <div class="bento-grid only-desktop">
          <article class="bento-card bento-large">
            <div class="bento-icon">{{ whyItems[0].icon }}</div>
            <div class="bento-content">
              <h3>{{ whyItems[0].title }}</h3>
              <p>{{ whyItems[0].desc }}</p>
            </div>
          </article>
          <article class="bento-card bento-small">
            <div class="bento-icon">{{ whyItems[1].icon }}</div>
            <div class="bento-content">
              <h3>{{ whyItems[1].title }}</h3>
              <p>{{ whyItems[1].desc }}</p>
            </div>
          </article>
          <article class="bento-card bento-small">
            <div class="bento-icon">{{ whyItems[2].icon }}</div>
            <div class="bento-content">
              <h3>{{ whyItems[2].title }}</h3>
              <p>{{ whyItems[2].desc }}</p>
            </div>
          </article>
          <article class="bento-card bento-large">
            <div class="bento-icon">{{ whyItems[3].icon }}</div>
            <div class="bento-content">
              <h3>{{ whyItems[3].title }}</h3>
              <p>{{ whyItems[3].desc }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ========== CURRICULUM ========== -->
    <section id="curriculum" class="section curriculum-section" ref="curriculumRef">
      <div class="curriculum-bg"></div>
      <div class="container">
        <div class="section-header section-header-dark">
          <span class="eyebrow-dark">Day-by-day roadmap</span>
          <h2>Your 7-day <em>learning path</em></h2>
          <p class="section-desc-dark">From zero to hero — a carefully crafted curriculum.</p>
        </div>

        <!-- Mobile Carousel -->
        <div class="carousel-mobile only-mobile">
          <article v-for="(day, index) in curriculum" :key="day.day || index" class="curriculum-item" :style="{ '--i': index }">
            <div class="curriculum-marker"><span class="marker-day">Day {{ day.day || index + 1 }}</span></div>
            <div class="curriculum-content">
              <h3>{{ day.title }}</h3>
              <p>{{ day.description || 'Practical, guided learning with hands-on exercises and real projects.' }}</p>
            </div>
          </article>
        </div>

        <!-- Desktop Grid -->
        <div class="curriculum-timeline only-desktop">
          <article v-for="(day, index) in curriculum" :key="day.day || index" class="curriculum-item" :style="{ '--i': index }">
            <div class="curriculum-marker"><span class="marker-day">Day {{ day.day || index + 1 }}</span></div>
            <div class="curriculum-content">
              <h3>{{ day.title }}</h3>
              <p>{{ day.description || 'Practical, guided learning with hands-on exercises and real projects.' }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ========== WHO IS THIS FOR ========== -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow-light">Built for you</span>
          <h2>Who is this <em>bootcamp</em> for?</h2>
        </div>

        <!-- Mobile Carousel -->
        <div class="carousel-mobile only-mobile">
          <div v-for="(person, i) in whoFor" :key="person.title" class="who-card" :style="{ '--i': i }">
            <div class="who-emoji">{{ person.emoji }}</div>
            <h3>{{ person.title }}</h3>
            <p>{{ person.desc }}</p>
          </div>
        </div>

        <!-- Desktop Grid -->
        <div class="who-grid only-desktop">
          <div v-for="(person, i) in whoFor" :key="person.title" class="who-card" :style="{ '--i': i }">
            <div class="who-emoji">{{ person.emoji }}</div>
            <h3>{{ person.title }}</h3>
            <p>{{ person.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ========== REGISTRATION ========== -->
    <section id="register" class="section register-section">
      <div class="container">
        <div class="register-card">
          <div class="register-left">
            <span class="eyebrow-light">Free registration</span>
            <h2>Reserve your <em>spot</em></h2>
            <p class="register-desc">No payment. No credit card. Just your commitment to learn.</p>

            <div class="register-perks">
              <div class="perk"><span>✓</span> 7 live sessions</div>
              <div class="perk"><span>✓</span> Mini project experience</div>
              <div class="perk"><span>✓</span> Career guidance session</div>
              <div class="perk"><span>✓</span> Completion certificate</div>
            </div>

            <div class="register-countdown-mini" v-if="registrationOpen">
              <p>⏰ Closes in <strong>{{ countdown.days }}d {{ countdown.hours }}h {{ countdown.minutes }}m {{ countdown.seconds }}s</strong></p>
            </div>
          </div>

          <form @submit.prevent="submit" class="register-form" novalidate>
            <div v-if="!registrationOpen" class="closed-banner" role="alert">
              <strong>Registration Closed</strong>
              <p>{{ registrationClosedMessage }}</p>
            </div>

            <fieldset :disabled="!registrationOpen" class="register-fields">
              <div class="form-step">
                <span class="step-num">01</span>
                <h3>Personal Info</h3>
              </div>
              <div class="field-grid">
                <label class="field">
                  <span>Full Name <em>*</em></span>
                  <input v-model.trim="form.full_name" :class="{ invalid: errors.full_name }" autocomplete="name" placeholder="Ananya Sharma" />
                </label>
                <label class="field">
                  <span>Email <em>*</em></span>
                  <input v-model.trim="form.email" :class="{ invalid: errors.email }" type="email" autocomplete="email" placeholder="you@example.com" />
                </label>
                <label class="field">
                  <span>WhatsApp <em>*</em></span>
                  <input v-model.trim="form.phone" :class="{ invalid: errors.phone }" type="tel" autocomplete="tel" placeholder="+91 98765 43210" />
                </label>
                <label class="field">
                  <span>Age Group <em>*</em></span>
                  <select v-model="form.age_group" :class="{ invalid: errors.age_group }">
                    <option value="">Select</option>
                    <option v-for="a in ['Under 13','13-17','18-24','25-34','35+']" :key="a">{{ a }}</option>
                  </select>
                </label>
                <label class="field">
                  <span>City</span>
                  <input v-model.trim="form.city" autocomplete="address-level2" placeholder="Mumbai" />
                </label>
                <label class="field">
                  <span>State</span>
                  <input v-model.trim="form.state" autocomplete="address-level1" placeholder="Maharashtra" />
                </label>
              </div>

              <div class="form-step">
                <span class="step-num">02</span>
                <h3>Education</h3>
              </div>
              <div class="field-grid">
                <label class="field">
                  <span>Education Level <em>*</em></span>
                  <select v-model="form.education_level" :class="{ invalid: errors.education_level }">
                    <option value="">Select</option>
                    <option v-for="level in educationLevels" :key="level">{{ level }}</option>
                  </select>
                </label>
                <label class="field">
                  <span>Institution</span>
                  <input v-model.trim="form.institution_name" placeholder="Your school/college" />
                </label>
                <label class="field">
                  <span>Course</span>
                  <input v-model.trim="form.course" placeholder="B.Tech CSE" />
                </label>
                <label class="field">
                  <span>Year of Study</span>
                  <input v-model.trim="form.year_of_study" placeholder="2nd Year" />
                </label>
                <label class="field">
                  <span>Coding Experience</span>
                  <select v-model="form.coding_experience">
                    <option value="">Select</option>
                    <option v-for="e in ['Complete Beginner','Basic Knowledge','Intermediate']" :key="e">{{ e }}</option>
                  </select>
                </label>
                <label class="field">
                  <span>Interested Area</span>
                  <select v-model="form.interested_area">
                    <option value="">Select</option>
                    <option v-for="area in interests" :key="area">{{ area }}</option>
                  </select>
                </label>
              </div>

              <label class="field">
                <span>Why do you want to join?</span>
                <textarea v-model.trim="form.motivation" rows="3" placeholder="Share your motivation..."></textarea>
              </label>

              <div class="form-step">
                <span class="step-num">03</span>
                <h3>How did you find us?</h3>
              </div>
              <div class="field-grid">
                <label class="field">
                  <span>Referral Source</span>
                  <select v-model="form.referral_source">
                    <option value="">Select</option>
                    <option v-for="source in sources" :key="source">{{ source }}</option>
                  </select>
                </label>
                <label class="field">
                  <span>Referral Code</span>
                  <input v-model.trim="form.referral_code" placeholder="Optional" />
                </label>
              </div>

              <label v-if="form.age_group === 'Under 13' || form.age_group === '13-17'" class="consent">
                <input type="checkbox" v-model="form.parental_consent" />
                <span>Parent/guardian has approved this registration.</span>
              </label>

              <label class="consent">
                <input type="checkbox" v-model="form.terms_accepted" />
                <span>I accept the <a href="/privacy" target="_blank">Privacy Policy</a> and <a href="/terms" target="_blank">Terms</a>. <em>*</em></span>
              </label>
              <p v-if="errors.terms_accepted" class="field-error">{{ errors.terms_accepted }}</p>

              <label class="consent">
                <input type="checkbox" v-model="form.marketing_consent" />
                <span>Send me future course updates.</span>
              </label>

              <p v-if="submitError" class="submit-error">{{ submitError }}</p>

              <button class="btn-submit" type="submit" :disabled="submitting || !registrationOpen">
                <span v-if="!registrationOpen">Registration Closed</span>
                <span v-else-if="submitting" class="spinner"></span>
                <span v-else class="btn-submit-content">
                  Reserve My Free Seat
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </span>
              </button>
            </fieldset>
          </form>
        </div>
      </div>
    </section>

    <!-- ========== FAQ ========== -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow-light">Questions?</span>
          <h2>Frequently asked <em>questions</em></h2>
        </div>

        <!-- Mobile Carousel -->
        <div class="carousel-mobile only-mobile">
          <details v-for="(faq, i) in faqs" :key="faq.question" class="faq-item" :style="{ '--i': i }">
            <summary>
              <span>{{ faq.question }}</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
            </summary>
            <p>{{ faq.answer }}</p>
          </details>
        </div>

        <!-- Desktop Grid -->
        <div class="faq-grid only-desktop">
          <details v-for="(faq, i) in faqs" :key="faq.question" class="faq-item" :style="{ '--i': i }">
            <summary>
              <span>{{ faq.question }}</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
            </summary>
            <p>{{ faq.answer }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- ========== FINAL CTA ========== -->
    <section class="final-cta">
      <div class="cta-bg-orb"></div>
      <div class="container cta-inner">
        <h2>{{ registrationOpen ? 'Your coding journey starts today.' : 'Registrations are currently closed.' }}</h2>
        <p>{{ registrationOpen ? 'Build practical coding skills through a free beginner-friendly bootcamp.' : 'Check back soon — we open new batches regularly.' }}</p>
        <a :href="registrationOpen ? '#register' : undefined" class="btn-cta" :class="{ disabled: !registrationOpen }" :aria-disabled="!registrationOpen">
          {{ registrationOpen ? 'Claim My Free Spot' : 'Registration Closed' }}
          <svg v-if="registrationOpen" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, reactive, ref, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../services/axios'

const route = useRoute()
const router = useRouter()
const curriculumRef = ref(null)

const bootcamp = ref({
  title: 'Free 7 Days Coding Bootcamp',
  slug: 'free-7-days-coding-bootcamp',
  start_date: '2026-12-22',
  whatsapp_group_link: null,
  registration_open: true,
  registration_start_date: null,
  registration_end_date: null,
  curriculum: [
    { day: 1, title: 'HTML Fundamentals', description: 'Build your first webpage structure.' },
    { day: 2, title: 'CSS & Responsive Design', description: 'Style and make sites mobile-friendly.' },
    { day: 3, title: 'JavaScript Basics', description: 'Add interactivity to web pages.' },
    { day: 4, title: 'Python Fundamentals', description: 'Learn programming logic the easy way.' },
    { day: 5, title: 'Practical Coding Exercises', description: 'Hands-on problem solving session.' },
    { day: 6, title: 'Mini Project Development', description: 'Build a complete real-world project.' },
    { day: 7, title: 'Career Guidance', description: 'How to land your first coding role.' },
  ],
})

const educationLevels = ['School Student','Diploma Student','Undergraduate Student','Postgraduate Student','Graduate','Working Professional','Other']
const interests = ['Web Development','Python Programming','Data Science','Artificial Intelligence','All of the Above']
const sources = ['Instagram','YouTube','Facebook','LinkedIn','WhatsApp','Google Search','Friend or Referral','College Community','Other']

const whyItems = [
  { icon: '🎥', title: 'Live Sessions', desc: 'Interactive online classes with real instructors.' },
  { icon: '💻', title: 'Hands-On Projects', desc: 'Build real projects you can showcase.' },
  { icon: '🎯', title: 'Beginner Friendly', desc: 'Zero experience required — we start from scratch.' },
  { icon: '🚀', title: 'Career Support', desc: 'Guidance on interviews and portfolio building.' },
]
const whoFor = [
  { emoji: '🎒', title: 'School Students', desc: 'Start early, build a strong foundation.' },
  { emoji: '🎓', title: 'College Students', desc: 'Add real skills to your resume.' },
  { emoji: '💼', title: 'Working Professionals', desc: 'Upskill or transition to tech.' },
  { emoji: '🌱', title: 'Complete Beginners', desc: 'No coding experience? Perfect fit.' },
]
const faqs = [
  { question: 'Is the bootcamp really free?', answer: 'Yes — 100% free. No hidden charges, no credit card required. Just register and start learning.' },
  { question: 'Do I need coding experience?', answer: 'Not at all. The bootcamp is designed for absolute beginners. We start from the very basics.' },
  { question: 'Is it online or offline?', answer: 'Everything is online — live sessions via video conferencing, plus recorded resources.' },
  { question: 'Will I get a certificate?', answer: 'Yes, a completion certificate is provided when you finish the bootcamp (subject to program settings).' },
  { question: 'What if I miss a session?', answer: 'Recordings are provided so you can catch up anytime.' },
  { question: 'How much time per day?', answer: 'About 1.5–2 hours per session, including hands-on exercises.' },
]

// ===== COUNTDOWN =====
const countdown = reactive({ days: '00', hours: '00', minutes: '00', seconds: '00' })
let countdownTimer = null
function getTargetDate() {
  if (bootcamp.value.registration_end_date) {
    const d = new Date(bootcamp.value.registration_end_date)
    if (!isNaN(d.getTime())) return d
  }
  if (bootcamp.value.start_date) {
    const d = new Date(`${bootcamp.value.start_date}T00:00:00Z`)
    if (!isNaN(d.getTime())) return d
  }
  const d = new Date(); d.setDate(d.getDate() + 7); return d
}
function tick() {
  const diff = getTargetDate().getTime() - Date.now()
  if (diff <= 0) { Object.assign(countdown, { days:'00', hours:'00', minutes:'00', seconds:'00' }); return }
  countdown.days = String(Math.floor(diff / 86400000)).padStart(2, '0')
  countdown.hours = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0')
  countdown.minutes = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0')
  countdown.seconds = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0')
}

// ===== COMPUTED =====
const curriculum = computed(() => bootcamp.value.curriculum?.length ? bootcamp.value.curriculum : [])
const durationLabel = computed(() => {
  const start = bootcamp.value.start_date ? new Date(`${bootcamp.value.start_date}T00:00:00Z`) : null
  const end = bootcamp.value.end_date ? new Date(`${bootcamp.value.end_date}T00:00:00Z`) : null
  if (start && end && !Number.isNaN(start.getTime()) && !Number.isNaN(end.getTime()) && end >= start) {
    const days = Math.floor((end - start) / 86400000) + 1
    return `${days} ${days === 1 ? 'Day' : 'Days'}`
  }
  return curriculum.value.length ? `${curriculum.value.length} Sessions` : 'To be announced'
})
const registrationOpen = computed(() => {
  if (bootcampLoadError.value) return false
  if (!bootcamp.value.registration_open) return false
  const now = new Date()
  if (bootcamp.value.registration_start_date) {
    const s = new Date(bootcamp.value.registration_start_date)
    if (!Number.isNaN(s.getTime()) && now < s) return false
  }
  if (bootcamp.value.registration_end_date) {
    const e = new Date(bootcamp.value.registration_end_date)
    if (!Number.isNaN(e.getTime()) && now > e) return false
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

// ===== HELPERS =====
function formatDate(value) {
  if (!value) return 'Not announced'
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`))
}
function formatDateTime(value) {
  if (!value) return ''
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return ''
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit' }).format(d)
}
function scrollToCurriculum() {
  curriculumRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// ===== FORM =====
const form = reactive({
  full_name:'', email:'', phone:'', age_group:'', city:'', state:'', education_level:'',
  institution_name:'', course:'', year_of_study:'', coding_experience:'', interested_area:'',
  motivation:'', referral_source:'', referral_code:'', terms_accepted:false,
  marketing_consent:false, parental_consent:false,
})
const errors = reactive({})
const submitError = ref('')
const submitting = ref(false)
const bootcampLoadError = ref('')

// ===== LIFECYCLE =====
onMounted(async () => {
  await loadBootcamp()
  tick()
  countdownTimer = setInterval(tick, 1000)
})
onUnmounted(() => { if (countdownTimer) clearInterval(countdownTimer) })

async function loadBootcamp() {
  const requestedSlug = typeof route.query.slug === 'string' ? route.query.slug.trim() : ''
  if (requestedSlug) {
    try {
      const { data } = await api.get(`/api/bootcamps/${encodeURIComponent(requestedSlug)}`)
      if (!data.bootcamp) throw new Error('The requested bootcamp was not found.')
      bootcamp.value = data.bootcamp; tick(); return
    } catch (error) {
      bootcampLoadError.value = error.response?.data?.error || error.message || 'The requested bootcamp could not be loaded.'
      return
    }
  }
  try {
    const { data } = await api.get('/api/bootcamps/active')
    const active = data.bootcamps?.[0]
    if (active) bootcamp.value = active
    else {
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
  tick()
}

async function submit() {
  if (!registrationOpen.value) { submitError.value = registrationClosedMessage.value; return }
  Object.keys(errors).forEach(k => delete errors[k])
  submitError.value = ''
  if (!form.terms_accepted) errors.terms_accepted = 'You must accept the Privacy Policy and Terms.'
  if ((form.age_group === 'Under 13' || form.age_group === '13-17') && !form.parental_consent) {
    errors.terms_accepted = 'Parental or guardian consent is required.'
  }
  if (Object.keys(errors).length) return

  submitting.value = true
  try {
    const payload = {
      ...form,
      utm_source: route.query.utm_source,
      utm_medium: route.query.utm_medium,
      utm_campaign: route.query.utm_campaign,
      utm_content: route.query.utm_content,
    }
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
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700&display=swap');

/* ============ BASE TOKENS ============ */
.bootcamp-page {
  --ink: #0f172a;
  --ink-soft: #475569;
  --line: #e2e8f0;
  --bg: #ffffff;
  --bg-soft: #f8fafc;
  --accent: #4f46e5;
  --accent-2: #7c3aed;
  --grad: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #06b6d4 100%);
  --radius: 24px;
  --radius-sm: 16px;
  --shadow-sm: 0 1px 3px rgba(15, 23, 42, 0.05);
  --shadow-md: 0 12px 32px -8px rgba(15, 23, 42, 0.08);
  --shadow-lg: 0 32px 64px -16px rgba(15, 23, 42, 0.15);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  font-family: 'Inter', sans-serif;
  color: var(--ink);
  background: var(--bg);
  overflow-x: hidden;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
.bootcamp-page * { box-sizing: border-box; }
.bootcamp-page em { font-style: italic; color: var(--accent); }

.container { width: min(1200px, calc(100% - 48px)); margin: 0 auto; position: relative; z-index: 2; }

/* ============ ANNOUNCEMENT BAR ============ */
.announcement-bar {
  background: #090e17;
  color: #94a3b8;
  font-size: 13px;
  font-weight: 500;
  overflow: hidden;
  padding: 12px 0;
  letter-spacing: 0.05em;
  border-bottom: 1px solid rgba(255,255,255,0.05);
}
.marquee { display: flex; gap: 32px; white-space: nowrap; animation: marquee 35s linear infinite; }
.marquee span { flex-shrink: 0; display: flex; align-items: center; gap: 8px; }
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

/* ============ HERO ============ */
.hero { position: relative; background: #090e17; color: white; padding: 96px 0 0; overflow: hidden; }
.hero::before {
  content: '';
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: radial-gradient(ellipse at 50% 40%, black 20%, transparent 70%);
  pointer-events: none;
}
.hero-grid-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 0%, rgba(79, 70, 229, 0.15), transparent 60%); pointer-events: none; }
.hero-glow { position: absolute; border-radius: 50%; filter: blur(120px); opacity: 0.4; pointer-events: none; }
.hero-glow-1 { width: 600px; height: 600px; background: #4f46e5; top: -200px; left: -150px; }
.hero-glow-2 { width: 500px; height: 500px; background: #06b6d4; bottom: 0; right: -100px; }

.hero-inner { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 72px; align-items: center; padding-bottom: 80px; }

.error-banner {
  position: absolute; top: -40px; left: 0; right: 0;
  background: rgba(220, 38, 38, 0.1); backdrop-filter: blur(12px);
  padding: 14px 20px; border-radius: 12px;
  color: #fca5a5; font-size: 14px; font-weight: 500;
  border: 1px solid rgba(239, 68, 68, 0.2); z-index: 10;
}

.hero-badge {
  display: inline-flex; align-items: center; gap: 10px;
  font-size: 12px; font-weight: 600;
  letter-spacing: 0.1em; text-transform: uppercase;
  color: #e0e7ff;
  background: rgba(79, 70, 229, 0.1);
  border: 1px solid rgba(129, 140, 248, 0.2);
  padding: 8px 18px; border-radius: 100px;
  backdrop-filter: blur(12px);
  animation: fadeUp 0.8s var(--ease) both;
}
.badge-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 0 4px rgba(52, 211, 153, 0.15);
  animation: pulse 2s infinite;
}
@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 4px rgba(52, 211, 153, 0.15); }
  50% { box-shadow: 0 0 0 8px rgba(52, 211, 153, 0.05); }
}

.hero-title {
  font-size: clamp(48px, 6vw, 80px);
  line-height: 1.05; letter-spacing: -0.04em;
  font-weight: 800; margin: 24px 0;
  animation: fadeUp 0.8s 0.1s var(--ease) both;
}
.title-line-1 {
  display: block;
  background: linear-gradient(110deg, #f8fafc 10%, #c4b5fd 38%, #67e8f9 58%, #f8fafc 90%);
  background-size: 240% 100%;
  -webkit-background-clip: text; background-clip: text;
  color: transparent;
  animation: title-color-flow 8s ease-in-out infinite;
}
.title-line-2 {
  display: block;
  background: linear-gradient(110deg, #a5b4fc 8%, #818cf8 36%, #67e8f9 62%, #a5b4fc 92%);
  background-size: 240% 100%;
  -webkit-background-clip: text; background-clip: text;
  color: transparent;
  animation: title-color-flow 7s ease-in-out infinite;
}
.title-line-2 em {
  font-style: italic; color: transparent;
  background: linear-gradient(110deg, #fbbf24 8%, #fb7185 46%, #f97316 66%, #fbbf24 92%);
  background-size: 240% 100%;
  -webkit-background-clip: text; background-clip: text;
  animation: title-color-flow 5.5s ease-in-out infinite reverse;
}
@keyframes title-color-flow {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.hero-subtitle {
  font-size: 18px; color: #94a3b8;
  max-width: 520px; line-height: 1.7;
  margin-bottom: 40px;
  animation: fadeUp 0.8s 0.2s var(--ease) both;
}

/* COUNTDOWN */
.countdown-wrapper {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px; padding: 24px;
  margin-bottom: 40px;
  backdrop-filter: blur(12px);
  animation: fadeUp 0.8s 0.3s var(--ease) both;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.05);
}
.countdown-label {
  display: flex; align-items: center; gap: 10px;
  font-size: 12px; font-weight: 600;
  letter-spacing: 0.1em; text-transform: uppercase;
  color: #cbd5e1; margin: 0 0 16px;
}
.pulse-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: #f87171;
  animation: pulseRed 1.4s infinite;
}
@keyframes pulseRed {
  0%, 100% { box-shadow: 0 0 0 0 rgba(248, 113, 113, 0.4); }
  50% { box-shadow: 0 0 0 8px rgba(248, 113, 113, 0); }
}
.countdown { display: flex; align-items: center; gap: 12px; }
.countdown-item {
  flex: 1; text-align: center;
  background: rgba(79, 70, 229, 0.1);
  border: 1px solid rgba(129, 140, 248, 0.15);
  border-radius: 14px; padding: 16px 8px;
  min-width: 0;
}
.countdown-value {
  font-family: 'JetBrains Mono', monospace;
  font-size: clamp(24px, 3.5vw, 36px);
  font-weight: 700; line-height: 1;
  color: #f8fafc; letter-spacing: -0.03em;
}
.countdown-unit {
  font-size: 10px; font-weight: 600;
  letter-spacing: 0.1em; text-transform: uppercase;
  color: #a5b4fc; margin-top: 8px;
}
.countdown-sep { font-size: 24px; font-weight: 400; color: #475569; padding-bottom: 16px; }

/* CTA buttons */
.hero-cta-group {
  display: flex; gap: 16px; flex-wrap: wrap;
  margin-bottom: 48px;
  animation: fadeUp 0.8s 0.4s var(--ease) both;
}
.btn-hero-primary {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  padding: 18px 36px; border-radius: 100px;
  background: #ffffff;
  color: #090e17; font-weight: 700; font-size: 15px;
  text-decoration: none;
  transition: all 0.3s var(--ease);
  border: 1px solid transparent;
}
.btn-hero-primary:hover { transform: translateY(-2px); box-shadow: 0 20px 40px -10px rgba(255,255,255,0.2); }
.btn-hero-secondary {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 18px 32px; border-radius: 100px;
  background: transparent;
  color: #e2e8f0; font-weight: 600; font-size: 15px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  cursor: pointer; transition: all 0.3s var(--ease);
}
.btn-hero-secondary:hover { background: rgba(255, 255, 255, 0.05); border-color: rgba(255, 255, 255, 0.3); }

/* Social proof */
.hero-social-proof { display: flex; align-items: center; gap: 16px; animation: fadeUp 0.8s 0.5s var(--ease) both; }
.avatar-stack { display: flex; }
.avatar-stack img, .avatar-more {
  width: 40px; height: 40px; border-radius: 50%;
  border: 2px solid #090e17; margin-left: -12px;
  object-fit: cover;
}
.avatar-stack img:first-child { margin-left: 0; }
.avatar-more {
  display: grid; place-items: center;
  background: #1e293b;
  color: white; font-size: 11px; font-weight: 700;
}
.proof-stars { color: #fbbf24; font-size: 14px; letter-spacing: 2px; }
.proof-text p { margin: 4px 0 0; font-size: 13px; color: #94a3b8; }
.proof-text strong { color: #f8fafc; }

/* Hero visual */
.hero-visual { position: relative; animation: fadeUp 0.8s 0.3s var(--ease) both; perspective: 1000px; }
.visual-card {
  background: #0d111a;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px; overflow: hidden;
  box-shadow: 0 40px 80px -20px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255,255,255,0.05);
  transform: rotateY(-5deg) rotateX(2deg);
  transition: transform 0.6s var(--ease);
}
.hero-visual:hover .visual-card { transform: rotateY(0deg) rotateX(0deg); }
.visual-card-header {
  display: flex; align-items: center; gap: 12px;
  padding: 16px 20px;
  background: rgba(255, 255, 255, 0.02);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}
.window-dots { display: flex; gap: 8px; }
.window-dots span { width: 10px; height: 10px; border-radius: 50%; background: #334155; }
.window-dots span:nth-child(1) { background: #ef4444; }
.window-dots span:nth-child(2) { background: #f59e0b; }
.window-dots span:nth-child(3) { background: #22c55e; }
.window-title { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #64748b; margin-left: auto; }
.code-block {
  font-family: 'JetBrains Mono', monospace;
  font-size: 14px; line-height: 1.8;
  padding: 28px 24px; margin: 0;
  color: #cbd5e1; overflow-x: auto;
}
.code-keyword { color: #c084fc; }
.code-var { color: #67e8f9; }
.code-prop { color: #fbbf24; }
.code-str { color: #86efac; }
.code-num { color: #fb923c; }
.code-fn { color: #a5b4fc; }
.code-comment { color: #64748b; font-style: italic; }

.floating-badge {
  position: absolute;
  display: flex; align-items: center; gap: 12px;
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px; padding: 12px 18px;
  backdrop-filter: blur(16px);
  box-shadow: 0 20px 40px -12px rgba(0, 0, 0, 0.6);
  animation: badgeFloat 5s ease-in-out infinite;
}
.badge-top { top: -24px; right: -24px; }
.badge-bottom { bottom: -24px; left: -24px; animation-delay: -2.5s; }
@keyframes badgeFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
.badge-icon-wrapper {
  display: grid; place-items: center;
  width: 36px; height: 36px; border-radius: 10px;
  background: rgba(255,255,255,0.05); font-size: 18px;
}
.floating-badge strong { display: block; font-size: 14px; color: #f8fafc; letter-spacing: -0.01em; }
.floating-badge small { font-size: 12px; color: #94a3b8; }

/* Stats strip */
.stats-strip {
  background: rgba(255, 255, 255, 0.01);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  padding: 40px 0; position: relative; z-index: 2;
}
.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; }
.stat-item { text-align: center; border-right: 1px solid rgba(255, 255, 255, 0.05); }
.stat-item:last-child { border-right: none; }
.stat-value {
  font-size: clamp(28px, 3.5vw, 40px); font-weight: 800;
  color: #f8fafc; letter-spacing: -0.03em;
}
.stat-label {
  font-size: 12px; font-weight: 600;
  letter-spacing: 0.1em; text-transform: uppercase;
  color: #64748b; margin-top: 8px;
}

/* ============ SECTIONS ============ */
.section { padding: 120px 0; }
.section-header { text-align: center; max-width: 720px; margin: 0 auto 64px; }
.eyebrow-light {
  display: inline-block; font-size: 12px; font-weight: 700;
  letter-spacing: 0.12em; text-transform: uppercase;
  color: var(--accent); background: rgba(79, 70, 229, 0.06);
  padding: 8px 16px; border-radius: 100px; margin-bottom: 20px;
}
.eyebrow-dark {
  display: inline-block; font-size: 12px; font-weight: 700;
  letter-spacing: 0.12em; text-transform: uppercase;
  color: #67e8f9; background: rgba(6, 182, 212, 0.1);
  padding: 8px 16px; border-radius: 100px; margin-bottom: 20px;
}
.section-header h2 {
  font-size: clamp(32px, 5vw, 48px);
  line-height: 1.15; letter-spacing: -0.03em;
  font-weight: 800; margin: 0 0 16px;
}
.section-desc { font-size: 18px; color: var(--ink-soft); margin: 0; }
.section-header-dark h2 { color: #f8fafc; }
.section-desc-dark { color: #94a3b8; font-size: 18px; }

/* ============ CAROUSEL (mobile only) ============ */
.only-mobile { display: none; }
.only-desktop { display: block; }

.carousel-mobile {
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  padding-bottom: 16px;
  scrollbar-width: none;
  scroll-behavior: smooth;
  padding-left: 4px;
  padding-right: 4px;
}
.carousel-mobile::-webkit-scrollbar { display: none; }
.carousel-mobile > * { scroll-snap-align: start; flex-shrink: 0; }

/* ============ BENTO GRID (WHY CARDS) ============ */
.bento-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: minmax(200px, auto);
  gap: 20px;
}
.bento-card {
  padding: 32px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: white;
  transition: all 0.4s var(--ease);
  position: relative;
  overflow: hidden;
  display: flex; flex-direction: column;
  box-shadow: var(--shadow-sm);
}
.bento-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); border-color: #cbd5e1; }
.bento-large { grid-column: span 2; }
.bento-icon {
  width: 56px; height: 56px;
  display: grid; place-items: center;
  border-radius: 16px; background: var(--bg-soft);
  font-size: 24px; margin-bottom: 24px;
  border: 1px solid var(--line);
}
.bento-content h3 { font-size: 20px; font-weight: 700; margin: 0 0 8px; color: var(--ink); letter-spacing: -0.01em; }
.bento-content p { font-size: 15px; color: var(--ink-soft); margin: 0; line-height: 1.6; }

/* Mobile Bento */
.carousel-mobile .bento-card { width: 85%; padding: 24px; }

/* ============ CURRICULUM ============ */
.curriculum-section { background: #090e17; color: white; position: relative; overflow: hidden; }
.curriculum-bg { position: absolute; inset: 0; background: radial-gradient(circle at 50% 0%, rgba(79, 70, 229, 0.1), transparent 60%); pointer-events: none; }
.curriculum-timeline { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; position: relative; }
.curriculum-item {
  display: flex; gap: 24px; padding: 32px;
  background: #0d111a;
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: var(--radius);
  transition: all 0.3s var(--ease);
}
.carousel-mobile .curriculum-item { width: 85%; padding: 24px; }
.curriculum-item:hover {
  background: #111622;
  border-color: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
  box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5);
}
.curriculum-marker { flex-shrink: 0; }
.marker-day {
  display: inline-block; padding: 6px 14px;
  border-radius: 100px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #e2e8f0; font-size: 12px; font-weight: 600;
  letter-spacing: 0.05em; text-transform: uppercase;
  white-space: nowrap;
}
.curriculum-content h3 { font-size: 19px; font-weight: 700; margin: 0 0 8px; color: #f8fafc; letter-spacing: -0.01em; }
.curriculum-content p { font-size: 15px; color: #94a3b8; margin: 0; line-height: 1.6; }

/* ============ WHO CARDS ============ */
.who-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.who-card {
  padding: 40px 24px; border-radius: var(--radius);
  background: white; border: 1px solid var(--line);
  text-align: center; transition: all 0.4s var(--ease);
}
.carousel-mobile .who-card { width: 75%; padding: 32px 24px; }
.who-card:hover { background: var(--bg-soft); transform: translateY(-4px); box-shadow: var(--shadow-md); border-color: #cbd5e1; }
.who-emoji { font-size: 48px; margin-bottom: 24px; display: inline-block; transition: transform 0.4s var(--ease); }
.who-card:hover .who-emoji { transform: scale(1.1) translateY(-4px); }
.who-card h3 { font-size: 18px; font-weight: 700; margin: 0 0 8px; color: var(--ink); }
.who-card p { font-size: 14px; color: var(--ink-soft); margin: 0; line-height: 1.6; }

/* ============ REGISTER ============ */
.register-section { background: var(--bg-soft); position: relative; }
.register-card {
  display: grid; grid-template-columns: 400px 1fr; gap: 0;
  background: white; border-radius: 32px; overflow: hidden;
  box-shadow: var(--shadow-lg); border: 1px solid var(--line);
}
.register-left {
  padding: 64px 48px;
  background: #090e17;
  color: white; position: relative; overflow: hidden;
}
.register-left::before {
  content: ''; position: absolute;
  top: -100px; right: -100px;
  width: 300px; height: 300px;
  background: radial-gradient(circle, rgba(79, 70, 229, 0.2), transparent 60%);
  border-radius: 50%; pointer-events: none;
}
.register-left .eyebrow-light { background: rgba(255, 255, 255, 0.05); color: #a5b4fc; border: 1px solid rgba(255, 255, 255, 0.1); }
.register-left h2 { font-size: 40px; letter-spacing: -0.03em; font-weight: 800; margin: 20px 0 16px; line-height: 1.1; }
.register-left h2 em { color: #67e8f9; font-style: italic; }
.register-desc { color: #94a3b8; font-size: 16px; margin: 0 0 40px; line-height: 1.6; }
.register-perks { display: flex; flex-direction: column; gap: 16px; position: relative; z-index: 1; }
.perk { display: flex; align-items: center; gap: 12px; font-size: 15px; font-weight: 500; color: #cbd5e1; }
.perk span {
  width: 24px; height: 24px; border-radius: 50%;
  background: rgba(52, 211, 153, 0.1); color: #34d399;
  display: grid; place-items: center;
  font-size: 12px; font-weight: 800; flex-shrink: 0;
}
.register-countdown-mini {
  margin-top: 40px; padding: 20px;
  background: rgba(251, 191, 36, 0.05);
  border: 1px solid rgba(251, 191, 36, 0.15);
  border-radius: 16px; position: relative; z-index: 1;
}
.register-countdown-mini p { margin: 0; font-size: 15px; color: #fcd34d; }
.register-countdown-mini strong { color: #fbbf24; font-family: 'JetBrains Mono', monospace; }

/* Register form */
.register-form { padding: 64px 56px; }
.register-fields { border: 0; padding: 0; margin: 0; min-width: 0; }
.register-fields:disabled { opacity: 0.55; }
.form-step { display: flex; align-items: center; gap: 16px; margin: 40px 0 24px; }
.form-step:first-child { margin-top: 0; }
.step-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px; font-weight: 700; color: var(--accent);
  background: rgba(79, 70, 229, 0.08);
  padding: 6px 12px; border-radius: 8px; letter-spacing: 0.05em;
}
.form-step h3 { font-size: 18px; font-weight: 700; margin: 0; color: var(--ink); letter-spacing: -0.01em; }
.field-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 20px; }
.field { display: flex; flex-direction: column; gap: 8px; margin-bottom: 20px; }
.field > span { font-size: 14px; font-weight: 600; color: var(--ink); }
.field > span em { color: #ef4444; font-style: normal; }
.field input, .field select, .field textarea {
  width: 100%; padding: 14px 16px;
  border: 1px solid var(--line); border-radius: 12px;
  background: white; color: var(--ink);
  font: inherit; font-size: 15px;
  transition: all 0.2s var(--ease);
  box-shadow: 0 1px 2px rgba(0,0,0,0.02);
}
.field input::placeholder, .field textarea::placeholder { color: #94a3b8; }
.field input:focus, .field select:focus, .field textarea:focus {
  outline: none; border-color: var(--accent);
  box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
}
.field .invalid { border-color: #ef4444; background: #fef2f2; }
.consent { display: flex; align-items: flex-start; gap: 12px; font-size: 14px; color: var(--ink-soft); margin-bottom: 16px; cursor: pointer; line-height: 1.5; }
.consent input { width: 18px; height: 18px; margin-top: 2px; flex-shrink: 0; accent-color: var(--accent); cursor: pointer; }
.consent a { color: var(--accent); font-weight: 600; text-decoration: none; }
.consent a:hover { text-decoration: underline; }
.consent em { color: #ef4444; font-style: normal; }
.field-error { color: #ef4444; font-size: 13px; margin: -8px 0 16px; font-weight: 500; }
.submit-error {
  background: #fef2f2; color: #b91c1c;
  padding: 16px 20px; border-radius: 12px;
  border-left: 4px solid #ef4444;
  font-size: 14px; margin-bottom: 24px;
  font-weight: 500;
  animation: shake 0.5s ease;
}
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-6px); }
  75% { transform: translateX(6px); }
}
.btn-submit {
  width: 100%; padding: 18px 24px;
  border: none; border-radius: 100px;
  background: var(--accent);
  color: white; font-size: 16px; font-weight: 700;
  cursor: pointer; display: inline-flex;
  align-items: center; justify-content: center; gap: 10px; flex-wrap: nowrap;
  box-shadow: 0 10px 24px -6px rgba(79, 70, 229, 0.4);
  transition: all 0.3s var(--ease); margin-top: 16px;
}
.btn-submit-content { display: inline-flex; align-items: center; justify-content: center; gap: 10px; white-space: nowrap; }
.btn-submit:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 16px 32px -8px rgba(79, 70, 229, 0.5); background: #4338ca; }
.btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }
.spinner {
  width: 20px; height: 20px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top-color: white; border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
.closed-banner {
  background: #fef2f2; border: 1px solid #fecaca;
  border-radius: 16px; padding: 20px 24px;
  margin-bottom: 24px; color: #991b1b;
}
.closed-banner strong { display: block; font-size: 16px; margin-bottom: 6px; }
.closed-banner p { margin: 0; font-size: 14px; }

/* ============ FAQ ============ */
.faq-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; max-width: 1000px; margin: 0 auto; }
.faq-item {
  background: white; border: 1px solid var(--line);
  border-radius: var(--radius); padding: 24px;
  transition: all 0.3s var(--ease);
  box-shadow: var(--shadow-sm);
}
.carousel-mobile .faq-item { width: 88%; padding: 24px; }
.faq-item:hover { border-color: #cbd5e1; box-shadow: var(--shadow-md); }
.faq-item[open] { border-color: var(--accent); background: #f8fafc; box-shadow: var(--shadow-md); }
.faq-item summary {
  display: flex; justify-content: space-between;
  align-items: center; gap: 16px;
  cursor: pointer; list-style: none;
  font-weight: 600; font-size: 16px; color: var(--ink);
  letter-spacing: -0.01em;
}
.faq-item summary::-webkit-details-marker { display: none; }
.faq-item summary svg { flex-shrink: 0; color: var(--ink-soft); transition: transform 0.3s var(--ease); }
.faq-item[open] summary svg { transform: rotate(45deg); color: var(--accent); }
.faq-item p {
  margin: 16px 0 0; padding-top: 16px;
  border-top: 1px solid var(--line);
  color: var(--ink-soft); font-size: 15px; line-height: 1.65;
}

/* ============ FINAL CTA ============ */
.final-cta {
  position: relative;
  background: #090e17;
  padding: 120px 24px; text-align: center;
  color: white; overflow: hidden;
  border-top: 1px solid rgba(255,255,255,0.05);
}
.cta-bg-orb {
  position: absolute; width: 800px; height: 800px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(79, 70, 229, 0.15), transparent 60%);
  top: 50%; left: 50%; transform: translate(-50%, -50%);
  pointer-events: none;
}
.cta-inner { position: relative; z-index: 2; }
.final-cta h2 { font-size: clamp(36px, 5vw, 56px); letter-spacing: -0.03em; font-weight: 800; margin: 0 0 20px; line-height: 1.1; }
.final-cta p { font-size: 18px; color: #94a3b8; max-width: 560px; margin: 0 auto 40px; }
.btn-cta {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  background: white; color: #090e17;
  padding: 18px 40px; border-radius: 100px;
  font-weight: 700; font-size: 16px;
  text-decoration: none;
  transition: all 0.3s var(--ease);
}
.btn-cta:hover:not(.disabled) { transform: translateY(-2px); box-shadow: 0 20px 40px -10px rgba(255,255,255,0.15); }
.btn-cta.disabled { opacity: 0.5; cursor: not-allowed; pointer-events: none; }

/* ============ ANIMATIONS ============ */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(32px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ============ RESPONSIVE ============ */
@media (max-width: 1024px) {
  .hero-inner { grid-template-columns: 1fr; gap: 56px; }
  .hero-visual { max-width: 600px; margin: 0 auto; }
  .visual-card { transform: none; }
  .bento-grid { grid-template-columns: repeat(2, 1fr); }
  .bento-large { grid-column: span 2; }
  .who-grid { grid-template-columns: repeat(2, 1fr); }
  .register-card { grid-template-columns: 1fr; }
  .register-left { padding: 48px 32px; }
  .register-form { padding: 48px 32px; }
  .curriculum-timeline { grid-template-columns: 1fr; }
}

@media (max-width: 700px) {
  .container { width: calc(100% - 32px); }
  .hero { padding-top: 64px; }
  .hero-title { font-size: 44px; }
  .hero-subtitle { font-size: 16px; }
  .countdown { gap: 6px; }
  .countdown-item { padding: 12px 4px; border-radius: 12px; }
  .countdown-value { font-size: 24px; }
  .countdown-sep { font-size: 20px; padding-bottom: 12px; }
  .hero-cta-group { flex-direction: column; }
  .btn-hero-primary, .btn-hero-secondary { width: 100%; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 24px; }
  .stat-item:nth-child(2) { border-right: none; }
  .stat-item:nth-child(3), .stat-item:nth-child(4) { border-top: 1px solid rgba(255, 255, 255, 0.05); padding-top: 24px; }
  .section { padding: 80px 0; }
  .section-header { margin-bottom: 48px; }
  .faq-grid { grid-template-columns: 1fr; }
  .field-grid { grid-template-columns: 1fr; }
  .register-left { padding: 40px 24px; }
  .register-form { padding: 40px 24px; }
  .register-left h2 { font-size: 32px; }
  .floating-badge { display: none; }
  .final-cta { padding: 80px 24px; }

  /* ===== MOBILE CAROUSEL SWITCH ===== */
  .only-mobile { display: flex; }
  .only-desktop { display: none; }
}

@media (max-width: 400px) {
  .carousel-mobile .bento-card { width: 92%; }
  .carousel-mobile .curriculum-item { width: 92%; }
  .carousel-mobile .who-card { width: 85%; }
  .carousel-mobile .faq-item { width: 94%; }
}

@media (prefers-reduced-motion: reduce) {
  .title-line-1,
  .title-line-2,
  .title-line-2 em { animation: none; }
}

/* ============ DARK MODE ============ */
html.dark .bootcamp-page {
  --ink: #f8fafc;
  --ink-soft: #94a3b8;
  --line: #1e293b;
  --bg: #090e17;
  --bg-soft: #0d111a;
}
html.dark .bento-card,
html.dark .who-card,
html.dark .faq-item,
html.dark .register-card,
html.dark .field input,
html.dark .field select,
html.dark .field textarea {
  background: #0d111a;
  color: #e2e8f0;
  border-color: #1e293b;
}
html.dark .bento-card:hover,
html.dark .who-card:hover,
html.dark .faq-item:hover { border-color: #334155; }
html.dark .who-card { background: #0d111a; }
html.dark .register-form { background: #0d111a; }
html.dark .form-step h3 { color: #f8fafc; }
html.dark .faq-item[open] { background: #111622; border-color: #334155; }
html.dark .faq-item p { border-top-color: #1e293b; }
html.dark .field input::placeholder,
html.dark .field textarea::placeholder { color: #475569; }
html.dark .section { background: #090e17; }
html.dark .register-section { background: #090e17; }
html.dark .bento-icon { background: #1e293b; border-color: #334155; }
</style>