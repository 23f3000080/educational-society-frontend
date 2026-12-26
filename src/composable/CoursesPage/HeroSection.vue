<template>
  <div class="courses-page min-h-screen relative overflow-x-clip">
    <!-- ===== AMBIENT BACKDROP ===== -->
    <div class="ambient" aria-hidden="true">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
    </div>

    <!-- ===== HERO ===== -->
    <header class="hero-wrap">
      <div class="hero-card">
        <div class="hero-grid" aria-hidden="true"></div>
        <div class="hero-glow g1" aria-hidden="true"></div>
        <div class="hero-glow g2" aria-hidden="true"></div>
        <div class="hero-glow g3" aria-hidden="true"></div>

        <div class="hero-inner">
          <div class="hero-copy">
            <span class="pill-eyebrow">
              <span class="pill-shimmer"></span>
              <span class="pill-dot"></span>
              <span>Popular Programs</span>
            </span>

            <h1 class="hero-title">
              Courses designed to help
              <br class="hidden sm:block" />
              students
              <span class="hero-highlight">
                enroll faster
                <svg class="underline-svg" viewBox="0 0 300 6" fill="none" preserveAspectRatio="none">
                  <path d="M2 4C50 1 100 1 150 2.5C200 4 250 4 298 2"
                        stroke="url(#heroGrad)" stroke-width="2.5" stroke-linecap="round"/>
                  <defs>
                    <linearGradient id="heroGrad" x1="0" y1="0" x2="300" y2="0">
                      <stop offset="0%" stop-color="#67e8f9"/>
                      <stop offset="100%" stop-color="#6ee7b7"/>
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            <p class="hero-sub">
              Transparent pricing. Real-world skills. A personalized learning path
              that turns curiosity into enrollment.
            </p>

            <div class="hero-social-proof">
              <div class="avatars">
                <span class="av av-1">A</span>
                <span class="av av-2">B</span>
                <span class="av av-3">C</span>
                <span class="av av-more">+2k</span>
              </div>
              <span class="proof-text">Join thousands of learners</span>
              <span class="proof-divider"></span>
              <span class="proof-rating">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.975a1 1 0 00.95.69h4.184c.969 0 1.371 1.24.588 1.81l-3.39 2.463a1 1 0 00-.364 1.118l1.287 3.974c.3.921-.755 1.688-1.54 1.118l-3.39-2.463a1 1 0 00-1.176 0l-3.39 2.463c-.784.57-1.838-.197-1.539-1.118l1.287-3.974a1 1 0 00-.364-1.118L2.04 9.402c-.783-.57-.38-1.81.588-1.81h4.184a1 1 0 00.95-.69l1.287-3.975z"/>
                </svg>
                <strong>{{ averageRating.toFixed(1) }}</strong>
                <span>avg rating</span>
              </span>
            </div>
          </div>

          <div class="hero-stats">
            <div class="stat-card">
              <div class="stat-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                </svg>
              </div>
              <p class="stat-num">{{ numberOfCourses }}</p>
              <p class="stat-label">Programs</p>
            </div>

            <div class="stat-card">
              <div class="stat-icon">
                <svg fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.975a1 1 0 00.95.69h4.184c.969 0 1.371 1.24.588 1.81l-3.39 2.463a1 1 0 00-.364 1.118l1.287 3.974c.3.921-.755 1.688-1.54 1.118l-3.39-2.463a1 1 0 00-1.176 0l-3.39 2.463c-.784.57-1.838-.197-1.539-1.118l1.287-3.974a1 1 0 00-.364-1.118L2.04 9.402c-.783-.57-.38-1.81.588-1.81h4.184a1 1 0 00.95-.69l1.287-3.975z"/>
                </svg>
              </div>
              <p class="stat-num">{{ averageRating.toFixed(1) }}★</p>
              <p class="stat-label">Avg Rating</p>
            </div>

            <div class="stat-card">
              <div class="stat-icon">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <p class="stat-num">Fast</p>
              <p class="stat-label">Enrollment</p>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- ===== STICKY FILTER BAR (app-like) ===== -->
    <nav class="filter-bar" aria-label="Filter courses">
      <div class="filter-scroll">
        <button
          v-for="cat in categories"
          :key="cat"
          class="filter-chip"
          :class="{ active: activeCategory === cat }"
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>
    </nav>

    <!-- ===== SECTION HEADER ===== -->
    <div class="section-head">
      <div>
        <div class="head-eyebrow">
          <span class="head-dot"></span>
          <span>Featured</span>
        </div>
        <h2 class="head-title">Explore Our Courses</h2>
        <p class="head-sub">Handpicked programs to accelerate your career</p>
      </div>

      <div class="head-actions">
        <span class="head-count">
          <strong>{{ filteredCourses.length }}</strong> programs
        </span>
        <!-- Mobile arrows -->
        <div class="mobile-arrows sm:hidden">
          <button @click="scrollCarousel(-1)" class="arrow-btn" aria-label="Previous">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          <button @click="scrollCarousel(1)" class="arrow-btn" aria-label="Next">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- ===== MOBILE CAROUSEL ===== -->
    <div class="mobile-rail-wrap sm:hidden">
      <div ref="carouselRail" class="carousel-rail">
        <article
          v-for="(course, index) in filteredCourses"
          :key="'m-' + course.slug"
          class="course-card"
        >
          <span class="card-index">{{ String(index + 1).padStart(2, '0') }}</span>
          <div class="card-hover-overlay"></div>

          <div class="card-media">
            <img
              :src="course.image"
              :srcset="course.imageSrcset"
              sizes="100vw"
              :alt="course.title"
              width="800"
              height="450"
              loading="lazy"
              decoding="async"
              class="card-image"
            />
            <div class="card-media-grad"></div>

            <div class="card-badges">
              <span class="badge badge-light">{{ course.badge }}</span>
              <span class="badge badge-cyan">{{ course.level }}</span>
            </div>

            <div class="card-media-foot">
              <div>
                <p class="media-eyebrow">Starts at</p>
                <p class="media-price">{{ formatPrice(course.offerPrice) }}</p>
              </div>
              <div class="save-pill">
                <p>Save</p>
                <strong>{{ savingsLabel(course) }}</strong>
              </div>
            </div>
          </div>

          <div class="card-body">
            <div class="card-title-row">
              <h3 class="card-title">{{ course.title }}</h3>
              <span class="rating-pill">★ {{ course.rating }}</span>
            </div>

            <p class="card-desc">{{ course.description }}</p>

            <div class="chip-row">
              <span v-for="chip in course.highlights.slice(0, 3)" :key="chip" class="chip">
                {{ chip }}
              </span>
            </div>

            <div class="price-block">
              <div class="price-row">
                <div>
                  <p class="price-label">Regular</p>
                  <p class="price-old">{{ formatPrice(course.price) }}</p>
                </div>
                <div class="price-right">
                  <p class="price-label accent">Offer</p>
                  <p class="price-now">{{ formatPrice(course.offerPrice) }}</p>
                </div>
              </div>
              <div class="price-meta">
                <span>{{ course.duration }}</span>
                <span class="seats">
                  <span class="seats-dot"></span>
                  {{ course.seatsLeft }} left
                </span>
              </div>
            </div>

            <div class="card-actions">
              <router-link :to="`/courses/${course.slug}`" class="btn-outline">
                Details
              </router-link>
              <router-link :to="getEnrollmentRoute(course.id)" class="btn-primary">
                Enroll →
              </router-link>
            </div>
          </div>
        </article>
      </div>

      <!-- Dots -->
      <div class="dots">
        <button
          v-for="(course, index) in filteredCourses"
          :key="'dot-' + course.slug"
          @click="scrollToCard(index)"
          class="dot"
          :class="{ active: activeDot === index }"
          :aria-label="`Go to course ${index + 1}`"
        ></button>
      </div>
    </div>

    <!-- ===== DESKTOP GRID ===== -->
    <div class="desktop-grid">
      <article
        v-for="(course, index) in filteredCourses"
        :key="'d-' + course.slug"
        class="course-card"
      >
        <span class="card-index">{{ String(index + 1).padStart(2, '0') }}</span>
        <div class="card-hover-overlay"></div>

        <div class="card-media card-media-lg">
          <img
            :src="course.image"
            :srcset="course.imageSrcset"
            sizes="(min-width: 1024px) 33vw, 50vw"
            :alt="course.title"
            width="800"
            height="450"
            loading="lazy"
            decoding="async"
            class="card-image"
          />
          <div class="card-media-grad"></div>

          <div class="card-badges">
            <span class="badge badge-light">{{ course.badge }}</span>
            <span class="badge badge-cyan">{{ course.level }}</span>
          </div>

          <div class="card-media-foot">
            <div>
              <p class="media-eyebrow">Starts at</p>
              <p class="media-price">{{ formatPrice(course.offerPrice) }}</p>
            </div>
            <div class="save-pill">
              <p>Save</p>
              <strong>{{ savingsLabel(course) }}</strong>
            </div>
          </div>
        </div>

        <div class="card-body card-body-lg">
          <div class="card-title-row">
            <h3 class="card-title">{{ course.title }}</h3>
            <span class="rating-pill">★ {{ course.rating }}</span>
          </div>

          <p class="card-desc">{{ course.description }}</p>

          <div class="chip-row">
            <span v-for="chip in course.highlights" :key="chip" class="chip">{{ chip }}</span>
          </div>

          <div class="price-block">
            <div class="price-row">
              <div>
                <p class="price-label">Regular Fee</p>
                <p class="price-old price-old-lg">{{ formatPrice(course.price) }}</p>
              </div>
              <div class="price-right">
                <p class="price-label accent">Offer Price</p>
                <p class="price-now price-now-lg">{{ formatPrice(course.offerPrice) }}</p>
              </div>
            </div>
            <div class="price-meta">
              <span class="meta-item">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                {{ course.duration }}
              </span>
              <span class="seats">
                <span class="seats-dot"></span>
                {{ course.seatsLeft }} seats left
              </span>
            </div>
          </div>

          <div class="stars-row">
            <div class="stars">
              <svg
                v-for="star in 5"
                :key="star"
                viewBox="0 0 20 20"
                :class="star <= course.rating ? 'fill-amber' : 'fill-empty'"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.975a1 1 0 00.95.69h4.184c.969 0 1.371 1.24.588 1.81l-3.39 2.463a1 1 0 00-.364 1.118l1.287 3.974c.3.921-.755 1.688-1.54 1.118l-3.39-2.463a1 1 0 00-1.176 0l-3.39 2.463c-.784.57-1.838-.197-1.539-1.118l1.287-3.974a1 1 0 00-.364-1.118L2.04 9.402c-.783-.57-.38-1.81.588-1.81h4.184a1 1 0 00.95-.69l1.287-3.975z"/>
              </svg>
            </div>
            <p class="rating-out">{{ course.rating }} out of 5</p>
          </div>

          <router-link :to="`/courses/${course.slug}`" class="btn-outline btn-block">
            View Details <span class="arrow">→</span>
          </router-link>
          <router-link :to="getEnrollmentRoute(course.id)" class="btn-primary btn-block">
            Enroll Now <span class="arrow">→</span>
          </router-link>

          <p class="card-footnote">Quick admission • Limited seats</p>
        </div>
      </article>
    </div>

    <!-- ===== TESTIMONIALS ===== -->
    <section class="testimonials">
      <div class="testimonials-head">
        <span class="pill-eyebrow pill-eyebrow-light">
          <span class="pill-dot"></span>
          <span>Student Stories</span>
        </span>
        <h2 class="testimonials-title">
          Loved by learners
          <span class="grad-cyan">across India</span>
        </h2>
        <p class="testimonials-sub">
          Real outcomes from students who turned curiosity into careers.
        </p>
      </div>

      <div class="testimonials-carousel">
        <div
          ref="testimonialRail"
          class="testimonial-rail"
          @scroll="handleTestimonialScroll"
        >
          <article
            v-for="(t, i) in testimonials"
            :key="i"
            class="testimonial-card"
          >
            <div class="t-quote-mark" aria-hidden="true">"</div>

            <div class="t-stars">
              <svg v-for="n in t.rating" :key="n" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.975a1 1 0 00.95.69h4.184c.969 0 1.371 1.24.588 1.81l-3.39 2.463a1 1 0 00-.364 1.118l1.287 3.974c.3.921-.755 1.688-1.54 1.118l-3.39-2.463a1 1 0 00-1.176 0l-3.39 2.463c-.784.57-1.838-.197-1.539-1.118l1.287-3.974a1 1 0 00-.364-1.118L2.04 9.402c-.783-.57-.38-1.81.588-1.81h4.184a1 1 0 00.95-.69l1.287-3.975z"/>
              </svg>
            </div>

            <p class="t-text">{{ t.quote }}</p>

            <div class="t-user">
              <div class="t-avatar" :style="{ background: t.color }">
                {{ t.initials }}
              </div>
              <div>
                <p class="t-name">{{ t.name }}</p>
                <p class="t-role">{{ t.role }}</p>
              </div>
              <span class="t-course">{{ t.course }}</span>
            </div>
          </article>
        </div>

        <div class="testimonial-dots">
          <button
            v-for="(t, i) in testimonials"
            :key="'td-' + i"
            @click="goToTestimonial(i)"
            class="t-dot"
            :class="{ active: activeTestimonial === i }"
            :aria-label="`Testimonial ${i + 1}`"
          ></button>
        </div>
      </div>
    </section>

    <!-- ===== FINAL CTA ===== -->
    <section class="final-cta">
      <div class="final-cta-card">
        <div class="final-glow" aria-hidden="true"></div>
        <div class="final-inner">
          <span class="pill-eyebrow pill-eyebrow-dark">
            <span class="pill-dot"></span>
            <span>Ready when you are</span>
          </span>
          <h3>Your next skill is one click away</h3>
          <p>Start with a free course preview and enroll when you're ready.</p>
          <div class="final-actions">
            <router-link to="/signup" class="btn-primary btn-lg">
              Create Free Account <span class="arrow">→</span>
            </router-link>
            <router-link to="/bootcamp" class="btn-ghost btn-lg">
              Join Free Bootcamp
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { courseCatalog } from '../../data/courseCatalog.js'
import { getEnrollmentRoute } from '../../utils/auth.js'

const formatPrice = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value || 0)

const savingsLabel = (course) => {
  const saving = Math.max((course.price || 0) - (course.offerPrice || 0), 0)
  return formatPrice(saving)
}

const courses = courseCatalog
const numberOfCourses = courses.length
const averageRating =
  courses.reduce((acc, c) => acc + (c.rating || 0), 0) / courses.length

/* ===== CATEGORIES / FILTER ===== */
const categories = ['All', 'Beginner', 'Intermediate', 'Advanced']
const activeCategory = ref('All')

const filteredCourses = computed(() => {
  if (activeCategory.value === 'All') return courses
  return courses.filter((c) => c.level === activeCategory.value)
})

/* ===== MOBILE CAROUSEL ===== */
const carouselRail = ref(null)
const activeDot = ref(0)

const scrollCarousel = (dir) => {
  if (!carouselRail.value) return
  const card = carouselRail.value.querySelector('.course-card')
  if (!card) return
  const w = card.offsetWidth + 16
  carouselRail.value.scrollBy({ left: dir * w, behavior: 'smooth' })
}

const scrollToCard = (index) => {
  if (!carouselRail.value) return
  const cards = carouselRail.value.querySelectorAll('.course-card')
  const target = cards[index]
  if (!target) return
  const scrollLeft =
    target.offsetLeft - (carouselRail.value.offsetWidth - target.offsetWidth) / 2
  carouselRail.value.scrollTo({ left: scrollLeft, behavior: 'smooth' })
  activeDot.value = index
}

const handleScroll = () => {
  if (!carouselRail.value) return
  const cards = carouselRail.value.querySelectorAll('.course-card')
  const center =
    carouselRail.value.scrollLeft + carouselRail.value.offsetWidth / 2
  let closest = 0
  let closestDist = Infinity
  cards.forEach((card, i) => {
    const cardCenter = card.offsetLeft + card.offsetWidth / 2
    const d = Math.abs(cardCenter - center)
    if (d < closestDist) {
      closestDist = d
      closest = i
    }
  })
  activeDot.value = closest
}

watch(filteredCourses, () => {
  activeDot.value = 0
  if (carouselRail.value) carouselRail.value.scrollTo({ left: 0, behavior: 'smooth' })
})

/* ===== TESTIMONIALS ===== */
const testimonials = ref([
  {
    name: 'Priya Sharma',
    role: 'Web Development Student',
    course: 'Full Stack Web Dev',
    initials: 'PS',
    color: 'linear-gradient(135deg, #06b6d4, #0e7490)',
    rating: 5,
    quote:
      'The teachers are incredibly supportive and the platform is super easy to use. I built my first web app within two weeks and landed my first internship!',
  },
  {
    name: 'Rahul Verma',
    role: 'Python Student',
    course: 'Python Programming',
    initials: 'RV',
    color: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    rating: 5,
    quote:
      'Step-by-step guidance made learning Python feel effortless. The real-world projects gave me the confidence to apply for developer roles.',
  },
  {
    name: 'Sneha Gupta',
    role: 'Data Science Student',
    course: 'Data Science',
    initials: 'SG',
    color: 'linear-gradient(135deg, #f59e0b, #d97706)',
    rating: 5,
    quote:
      'Well-structured courses with hands-on practice. I loved how each module built on the last — it felt like a real classroom, but better.',
  },
  {
    name: 'Amit Singh',
    role: 'Class X Alumnus',
    course: 'Board Prep',
    initials: 'AS',
    color: 'linear-gradient(135deg, #10b981, #047857)',
    rating: 5,
    quote:
      'Scored 95% in board exams! The doubt-clearing sessions and personal mentorship were game changers for my confidence.',
  },
])

const testimonialRail = ref(null)
const activeTestimonial = ref(0)

const handleTestimonialScroll = () => {
  if (!testimonialRail.value) return
  const cards = testimonialRail.value.querySelectorAll('.testimonial-card')
  const center =
    testimonialRail.value.scrollLeft + testimonialRail.value.offsetWidth / 2
  let closest = 0
  let closestDist = Infinity
  cards.forEach((card, i) => {
    const cc = card.offsetLeft + card.offsetWidth / 2
    const d = Math.abs(cc - center)
    if (d < closestDist) {
      closestDist = d
      closest = i
    }
  })
  activeTestimonial.value = closest
}

const goToTestimonial = (index) => {
  if (!testimonialRail.value) return
  const cards = testimonialRail.value.querySelectorAll('.testimonial-card')
  const target = cards[index]
  if (!target) return
  const scrollLeft =
    target.offsetLeft -
    (testimonialRail.value.offsetWidth - target.offsetWidth) / 2
  testimonialRail.value.scrollTo({ left: scrollLeft, behavior: 'smooth' })
  activeTestimonial.value = index
}

onMounted(() => {
  if (carouselRail.value) {
    carouselRail.value.addEventListener('scroll', handleScroll, { passive: true })
  }
})

onUnmounted(() => {
  if (carouselRail.value) {
    carouselRail.value.removeEventListener('scroll', handleScroll)
  }
})
</script>

<style scoped>
/* =========================================================
   BASE / TOKENS
========================================================= */
.courses-page {
  --ink: #0b1220;
  --muted: #64748b;
  --line: rgba(15, 23, 42, 0.08);
  --cyan: #06b6d4;
  --cyan-deep: #0e7490;
  --teal: #14b8a6;
  --amber: #f59e0b;
  --rose: #f43f5e;
  background: linear-gradient(
    to bottom,
    #f8fafc 0%,
    #ffffff 40%,
    #ecfeff 100%
  );
  font-family: "Inter", "Plus Jakarta Sans", system-ui, -apple-system,
    "Segoe UI", Roboto, sans-serif;
  color: var(--ink);
  padding-bottom: 40px;
}

:global(.dark .courses-page) {
  background: linear-gradient(to bottom, #030712 0%, #0b1220 55%, #0c1a1f 100%);
  color: #e2e8f0;
}

/* =========================================================
   AMBIENT ORBS
========================================================= */
.ambient {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  opacity: 0.28;
  animation: blobMove 20s ease-in-out infinite;
}
.orb-1 {
  width: 520px;
  height: 520px;
  top: -160px;
  right: -160px;
  background: radial-gradient(circle, #22d3ee, transparent 70%);
}
.orb-2 {
  width: 480px;
  height: 480px;
  bottom: -140px;
  left: -140px;
  background: radial-gradient(circle, #a78bfa, transparent 70%);
  animation-delay: -8s;
}
.orb-3 {
  width: 380px;
  height: 380px;
  top: 40%;
  left: 55%;
  background: radial-gradient(circle, #f0abfc, transparent 70%);
  animation-delay: -14s;
  opacity: 0.16;
}
:global(.dark .courses-page .orb) {
  opacity: 0.14;
}
@keyframes blobMove {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(40px, -60px) scale(1.1); }
  66% { transform: translate(-30px, 30px) scale(0.92); }
}

/* =========================================================
   HERO
========================================================= */
.hero-wrap {
  position: relative;
  z-index: 1;
  padding: 28px 16px 0;
  max-width: 1200px;
  margin: 0 auto;
}

.hero-card {
  position: relative;
  overflow: hidden;
  border-radius: 32px;
  padding: 44px 28px;
  background: linear-gradient(120deg, #0f4c5c 0%, #0b7285 45%, #155e75 100%);
  color: #fff;
  box-shadow:
    0 40px 100px -30px rgba(11, 114, 133, 0.55),
    0 0 0 1px rgba(255, 255, 255, 0.06) inset;
}
@media (min-width: 640px) {
  .hero-card {
    padding: 60px 48px;
  }
}

.hero-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.09) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.09) 1px, transparent 1px);
  background-size: 40px 40px;
  mask-image: radial-gradient(ellipse at center, #000 20%, transparent 78%);
  -webkit-mask-image: radial-gradient(ellipse at center, #000 20%, transparent 78%);
  opacity: 0.5;
  pointer-events: none;
}

.hero-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  pointer-events: none;
}
.g1 {
  width: 340px;
  height: 340px;
  top: -110px;
  right: -60px;
  background: rgba(34, 211, 238, 0.28);
}
.g2 {
  width: 380px;
  height: 380px;
  bottom: -100px;
  left: -60px;
  background: rgba(167, 139, 250, 0.24);
}
.g3 {
  width: 420px;
  height: 420px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(45, 212, 191, 0.14);
}

.hero-inner {
  position: relative;
  z-index: 2;
  display: grid;
  gap: 40px;
}
@media (min-width: 1024px) {
  .hero-inner {
    grid-template-columns: 1.3fr 0.7fr;
    align-items: end;
    gap: 56px;
  }
}

.pill-eyebrow {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  overflow: hidden;
  padding: 7px 16px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(14px);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #fef08a;
}
.pill-eyebrow-light {
  border-color: rgba(6, 182, 212, 0.25);
  background: rgba(6, 182, 212, 0.08);
  color: var(--cyan-deep);
}
.pill-eyebrow-dark {
  border-color: rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.08);
  color: #fef08a;
}
.pill-shimmer {
  position: absolute;
  inset: 0;
  width: 35%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.3),
    transparent
  );
  transform: translateX(-180%) skewX(-18deg);
  animation: shimmer 3s ease-in-out infinite;
}
@keyframes shimmer {
  0%, 45% { transform: translateX(-180%) skewX(-18deg); }
  70%, 100% { transform: translateX(420%) skewX(-18deg); }
}
.pill-dot {
  position: relative;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #fde047;
  box-shadow: 0 0 0 0 rgba(253, 224, 71, 0.7);
  animation: dotPulse 1.8s infinite;
}
.pill-eyebrow-light .pill-dot {
  background: var(--cyan);
  box-shadow: 0 0 0 0 rgba(6, 182, 212, 0.7);
  animation: dotPulseCyan 1.8s infinite;
}
@keyframes dotPulse {
  0% { box-shadow: 0 0 0 0 rgba(253, 224, 71, 0.7); }
  70% { box-shadow: 0 0 0 10px rgba(253, 224, 71, 0); }
  100% { box-shadow: 0 0 0 0 rgba(253, 224, 71, 0); }
}
@keyframes dotPulseCyan {
  0% { box-shadow: 0 0 0 0 rgba(6, 182, 212, 0.7); }
  70% { box-shadow: 0 0 0 10px rgba(6, 182, 212, 0); }
  100% { box-shadow: 0 0 0 0 rgba(6, 182, 212, 0); }
}

.hero-title {
  margin-top: 24px;
  font-size: clamp(2rem, 4.5vw, 3.75rem);
  font-weight: 900;
  line-height: 1.05;
  letter-spacing: -0.02em;
  color: #fde047;
  animation: fadeUp 0.8s ease-out both;
}
.hero-highlight {
  position: relative;
  display: inline-block;
  background: linear-gradient(90deg, #a5f3fc, #99f6e4, #a7f3d0);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.underline-svg {
  position: absolute;
  left: 0;
  bottom: -8px;
  width: 100%;
  height: 6px;
}

.hero-sub {
  margin-top: 22px;
  max-width: 580px;
  font-size: clamp(0.9rem, 1.2vw, 1.05rem);
  line-height: 1.7;
  color: rgba(207, 250, 254, 0.9);
  animation: fadeUp 0.8s ease-out 0.3s both;
}

.hero-social-proof {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 26px;
  font-size: 13px;
  animation: fadeUp 0.8s ease-out 0.5s both;
}
.avatars {
  display: flex;
  align-items: center;
}
.av {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 11px;
  font-weight: 800;
  color: #fff;
  border: 2px solid rgba(255, 255, 255, 0.35);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}
.av + .av {
  margin-left: -10px;
}
.av-1 { background: linear-gradient(135deg, #22d3ee, #0891b2); }
.av-2 { background: linear-gradient(135deg, #a78bfa, #db2777); }
.av-3 { background: linear-gradient(135deg, #fbbf24, #ea580c); }
.av-more {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  font-size: 10px;
}
.proof-text {
  color: rgba(207, 250, 254, 0.9);
}
.proof-divider {
  width: 1px;
  height: 16px;
  background: rgba(255, 255, 255, 0.24);
}
.proof-rating {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #fef08a;
}
.proof-rating svg {
  width: 15px;
  height: 15px;
}
.proof-rating span {
  color: rgba(207, 250, 254, 0.8);
}

/* stats */
.hero-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  animation: fadeUp 0.8s ease-out 0.6s both;
}
@media (min-width: 640px) {
  .hero-stats {
    gap: 14px;
  }
}
.stat-card {
  padding: 14px 8px;
  text-align: center;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(14px);
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
    background 0.4s ease;
}
.stat-card:hover {
  transform: translateY(-4px);
  background: rgba(255, 255, 255, 0.16);
}
.stat-icon {
  width: 30px;
  height: 30px;
  margin: 0 auto 8px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.15);
  color: #fef08a;
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.stat-icon svg {
  width: 15px;
  height: 15px;
}
.stat-card:hover .stat-icon {
  transform: scale(1.15) rotate(-6deg);
}
.stat-num {
  font-size: clamp(1.1rem, 2vw, 1.5rem);
  font-weight: 900;
  letter-spacing: -0.02em;
}
.stat-label {
  margin-top: 2px;
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(207, 250, 254, 0.8);
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* =========================================================
   STICKY FILTER BAR
========================================================= */
.filter-bar {
  position: sticky;
  top: 0;
  z-index: 20;
  margin: 28px auto 0;
  max-width: 1200px;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
  -webkit-backdrop-filter: blur(18px);
}
:global(.dark .courses-page .filter-bar) {
  background: rgba(3, 7, 18, 0.82);
  border-bottom-color: rgba(255, 255, 255, 0.06);
}
.filter-scroll {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
  scroll-snap-type: x mandatory;
}
.filter-scroll::-webkit-scrollbar {
  display: none;
}
.filter-chip {
  flex-shrink: 0;
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  background: #fff;
  color: #475569;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.01em;
  cursor: pointer;
  scroll-snap-align: start;
  transition: all 0.25s ease;
}
.filter-chip:hover {
  border-color: rgba(6, 182, 212, 0.4);
  color: var(--cyan-deep);
}
.filter-chip.active {
  background: linear-gradient(100deg, #0891b2, #0d9488);
  border-color: transparent;
  color: #fff;
  box-shadow: 0 8px 20px -6px rgba(6, 182, 212, 0.5);
}
:global(.dark .courses-page .filter-chip) {
  background: rgba(17, 24, 39, 0.6);
  border-color: rgba(255, 255, 255, 0.08);
  color: #cbd5e1;
}
:global(.dark .courses-page .filter-chip.active) {
  color: #fff;
}

/* =========================================================
   SECTION HEAD
========================================================= */
.section-head {
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 36px auto 22px;
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
@media (min-width: 640px) {
  .section-head {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }
}
.head-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.head-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--cyan);
  animation: dotPulseCyan 1.8s infinite;
}
.head-eyebrow span:last-child {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--cyan-deep);
}
:global(.dark .courses-page .head-eyebrow span:last-child) {
  color: #22d3ee;
}
.head-title {
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  font-weight: 900;
  letter-spacing: -0.02em;
  line-height: 1.1;
}
.head-sub {
  margin-top: 8px;
  font-size: 0.95rem;
  color: var(--muted);
}
:global(.dark .courses-page .head-sub) {
  color: #94a3b8;
}
.head-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
.head-count {
  display: none;
  font-size: 13px;
  font-weight: 600;
  color: var(--muted);
}
.head-count strong {
  color: var(--cyan-deep);
  font-weight: 900;
}
:global(.dark .courses-page .head-count strong) {
  color: #22d3ee;
}
@media (min-width: 640px) {
  .head-count {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
}
.mobile-arrows {
  display: flex;
  gap: 8px;
}
.arrow-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(15, 23, 42, 0.08);
  background: #fff;
  color: #475569;
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: 0 6px 18px -6px rgba(15, 23, 42, 0.12);
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.arrow-btn svg {
  width: 16px;
  height: 16px;
}
.arrow-btn:hover {
  transform: scale(1.1);
  background: linear-gradient(135deg, #0891b2, #0d9488);
  border-color: transparent;
  color: #fff;
  box-shadow: 0 12px 24px -8px rgba(6, 182, 212, 0.5);
}
.arrow-btn:active {
  transform: scale(0.95);
}
:global(.dark .courses-page .arrow-btn) {
  background: rgba(17, 24, 39, 0.7);
  border-color: rgba(255, 255, 255, 0.08);
  color: #cbd5e1;
}
:global(.dark .courses-page .arrow-btn:hover) {
  color: #fff;
}

/* =========================================================
   MOBILE CAROUSEL
========================================================= */
.mobile-rail-wrap {
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
}
@media (min-width: 640px) {
  .mobile-rail-wrap {
    display: none;
  }
}
.carousel-rail {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding: 16px;
  padding-bottom: 16px;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.carousel-rail::-webkit-scrollbar {
  display: none;
}
.carousel-rail > .course-card {
  flex-shrink: 0;
  width: 86vw;
  max-width: 360px;
  scroll-snap-align: center;
}

.dots {
  display: flex;
  justify-content: center;
  gap: 6px;
  margin-top: 12px;
}
.dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  border: none;
  background: rgba(148, 163, 184, 0.4);
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
}
.dot.active {
  width: 24px;
  background: linear-gradient(90deg, var(--cyan), var(--teal));
}

/* =========================================================
   DESKTOP GRID
========================================================= */
.desktop-grid {
  display: none;
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}
@media (min-width: 640px) {
  .desktop-grid {
    display: grid;
  }
}
@media (min-width: 1024px) {
  .desktop-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
  }
}

/* =========================================================
   COURSE CARD
========================================================= */
.course-card {
  position: relative;
  overflow: hidden;
  border-radius: 26px;
  background: #fff;
  border: 1px solid rgba(226, 232, 240, 0.8);
  box-shadow: 0 18px 50px -14px rgba(15, 23, 42, 0.1);
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.5s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.4s ease;
  will-change: transform;
}
:global(.dark .courses-page .course-card) {
  background: #111827;
  border-color: rgba(51, 65, 85, 0.4);
  box-shadow: 0 18px 50px -14px rgba(0, 0, 0, 0.55);
}
.course-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 30px 70px -20px rgba(2, 132, 199, 0.3);
  border-color: rgba(6, 182, 212, 0.4);
}
:global(.dark .courses-page .course-card:hover) {
  box-shadow: 0 30px 70px -20px rgba(6, 182, 212, 0.22);
  border-color: rgba(6, 182, 212, 0.5);
}

.card-index {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 20;
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  color: var(--cyan-deep);
  font-size: 13px;
  font-weight: 900;
  letter-spacing: -0.02em;
  box-shadow: 0 8px 20px -6px rgba(15, 23, 42, 0.18),
    0 0 0 1px rgba(15, 23, 42, 0.04) inset;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
:global(.dark .courses-page .card-index) {
  background: rgba(15, 23, 42, 0.92);
  color: #22d3ee;
  box-shadow: 0 8px 20px -6px rgba(0, 0, 0, 0.5),
    0 0 0 1px rgba(255, 255, 255, 0.08) inset;
}
.course-card:hover .card-index {
  transform: scale(1.12) rotate(-4deg);
  background: linear-gradient(135deg, #0891b2, #0d9488);
  color: #fff;
}

.card-hover-overlay {
  position: absolute;
  inset: 0;
  z-index: 10;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background: linear-gradient(
    135deg,
    rgba(6, 182, 212, 0.06),
    rgba(20, 184, 166, 0.04),
    rgba(14, 165, 233, 0.06)
  );
  transition: opacity 0.5s ease;
}
.course-card:hover .card-hover-overlay {
  opacity: 1;
}

.card-media {
  position: relative;
  height: 200px;
  overflow: hidden;
}
.card-media-lg {
  height: 220px;
}
@media (min-width: 1024px) {
  .card-media-lg {
    height: 240px;
  }
}
.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}
.course-card:hover .card-image {
  transform: scale(1.1);
}
.card-media-grad {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(2, 6, 23, 0.88) 0%,
    rgba(2, 6, 23, 0.24) 40%,
    transparent 75%
  );
}
.card-badges {
  position: absolute;
  top: 14px;
  left: 14px;
  display: flex;
  gap: 7px;
  z-index: 5;
}
.badge {
  padding: 5px 11px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  backdrop-filter: blur(10px);
}
.badge-light {
  background: rgba(255, 255, 255, 0.92);
  color: #0f172a;
}
.badge-cyan {
  background: var(--cyan);
  color: #fff;
  box-shadow: 0 6px 14px -4px rgba(6, 182, 212, 0.6);
}
.card-media-foot {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 14px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px;
  z-index: 5;
  color: #fff;
}
.media-eyebrow {
  font-size: 10px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(165, 243, 252, 0.92);
  font-weight: 700;
}
.media-price {
  font-size: clamp(1.4rem, 2.6vw, 1.85rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.02em;
  text-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  transform-origin: left center;
}
.course-card:hover .media-price {
  transform: scale(1.06);
}
.save-pill {
  padding: 8px 12px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(12px);
  text-align: right;
  min-width: 82px;
}
.save-pill p {
  font-size: 9.5px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: rgba(165, 243, 252, 0.9);
  font-weight: 700;
}
.save-pill strong {
  display: block;
  margin-top: 2px;
  font-size: 13px;
  font-weight: 900;
  color: #fef08a;
}

.card-body {
  padding: 20px;
  position: relative;
  z-index: 2;
}
.card-body-lg {
  padding: 24px;
}
.card-title-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}
.card-title {
  font-size: 1.05rem;
  font-weight: 900;
  line-height: 1.25;
  letter-spacing: -0.01em;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.35s ease;
}
@media (min-width: 640px) {
  .card-title {
    font-size: 1.2rem;
  }
}
.course-card:hover .card-title {
  color: var(--cyan-deep);
}
:global(.dark .courses-page .course-card:hover .card-title) {
  color: #22d3ee;
}
.rating-pill {
  flex-shrink: 0;
  padding: 4px 10px;
  border-radius: 999px;
  background: #fef3c7;
  color: #b45309;
  font-size: 11px;
  font-weight: 800;
}
:global(.dark .courses-page .rating-pill) {
  background: rgba(120, 53, 15, 0.4);
  color: #fcd34d;
}
.card-desc {
  font-size: 13px;
  line-height: 1.6;
  color: var(--muted);
  margin-bottom: 14px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
@media (min-width: 640px) {
  .card-desc {
    -webkit-line-clamp: 3;
    font-size: 13.5px;
  }
}
:global(.dark .courses-page .card-desc) {
  color: #94a3b8;
}
.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 16px;
}
.chip {
  padding: 4px 10px;
  border-radius: 999px;
  background: #f1f5f9;
  color: #475569;
  font-size: 11px;
  font-weight: 600;
  transition: all 0.3s ease;
}
:global(.dark .courses-page .chip) {
  background: rgba(30, 41, 59, 0.7);
  color: #cbd5e1;
}
.course-card:hover .chip {
  background: #ecfeff;
  color: var(--cyan-deep);
}
:global(.dark .courses-page .course-card:hover .chip) {
  background: rgba(8, 51, 68, 0.6);
  color: #67e8f9;
}

.price-block {
  padding: 14px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid rgba(15, 23, 42, 0.06);
  margin-bottom: 16px;
  transition: border-color 0.4s ease, background 0.4s ease;
}
:global(.dark .courses-page .price-block) {
  background: rgba(2, 6, 23, 0.5);
  border-color: rgba(255, 255, 255, 0.06);
}
.course-card:hover .price-block {
  border-color: rgba(6, 182, 212, 0.3);
  background: rgba(236, 254, 255, 0.5);
}
:global(.dark .courses-page .course-card:hover .price-block) {
  border-color: rgba(6, 182, 212, 0.4);
  background: rgba(8, 47, 73, 0.4);
}
.price-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}
.price-right {
  text-align: right;
}
.price-label {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--muted);
}
.price-label.accent {
  color: var(--cyan-deep);
}
:global(.dark .courses-page .price-label.accent) {
  color: #22d3ee;
}
.price-old {
  margin-top: 2px;
  font-size: 13px;
  font-weight: 700;
  color: #94a3b8;
  text-decoration: line-through;
}
.price-old-lg {
  font-size: 16px;
}
.price-now {
  margin-top: 2px;
  font-size: 1.5rem;
  font-weight: 900;
  letter-spacing: -0.02em;
  color: var(--cyan-deep);
}
.price-now-lg {
  font-size: 1.85rem;
}
:global(.dark .courses-page .price-now) {
  color: #22d3ee;
}
.price-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
  font-size: 11.5px;
  color: var(--muted);
}
:global(.dark .courses-page .price-meta) {
  color: #94a3b8;
}
.meta-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.meta-item svg {
  width: 13px;
  height: 13px;
}
.seats {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  color: #e11d48;
}
:global(.dark .courses-page .seats) {
  color: #fb7185;
}
.seats-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #f43f5e;
  animation: dotPulseRose 1.6s infinite;
}
@keyframes dotPulseRose {
  0% { box-shadow: 0 0 0 0 rgba(244, 63, 94, 0.7); }
  70% { box-shadow: 0 0 0 8px rgba(244, 63, 94, 0); }
  100% { box-shadow: 0 0 0 0 rgba(244, 63, 94, 0); }
}

.stars-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}
.stars {
  display: flex;
  gap: 2px;
}
.stars svg {
  width: 15px;
  height: 15px;
}
.fill-amber {
  fill: #fbbf24;
}
.fill-empty {
  fill: #e2e8f0;
}
:global(.dark .courses-page .fill-empty) {
  fill: #334155;
}
.rating-out {
  font-size: 12px;
  font-weight: 700;
  color: #059669;
}
:global(.dark .courses-page .rating-out) {
  color: #34d399;
}

.card-actions {
  display: flex;
  gap: 8px;
}
.btn-outline,
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex: 1;
  padding: 11px 16px;
  border-radius: 14px;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  overflow: hidden;
}
.btn-outline {
  background: #fff;
  border: 1px solid #a5f3fc;
  color: var(--cyan-deep);
  box-shadow: 0 4px 12px -4px rgba(6, 182, 212, 0.15);
}
.btn-outline:hover {
  transform: translateY(-2px);
  border-color: #22d3ee;
  background: #ecfeff;
  box-shadow: 0 8px 20px -8px rgba(6, 182, 212, 0.35);
}
:global(.dark .courses-page .btn-outline) {
  background: rgba(8, 47, 73, 0.3);
  border-color: rgba(6, 182, 212, 0.35);
  color: #67e8f9;
}
:global(.dark .courses-page .btn-outline:hover) {
  background: rgba(8, 47, 73, 0.6);
  border-color: #0891b2;
}
.btn-primary {
  background: linear-gradient(100deg, #0f766e, #0ea5a6 45%, #0284c7);
  background-size: 180% auto;
  color: #fff;
  box-shadow: 0 10px 24px -8px rgba(2, 132, 199, 0.55);
  border: none;
}
.btn-primary:hover {
  background-position: right center;
  transform: translateY(-2px);
  box-shadow: 0 16px 34px -12px rgba(2, 132, 199, 0.7);
}
.btn-primary .arrow,
.btn-outline .arrow {
  display: inline-block;
  transition: transform 0.3s ease;
}
.btn-primary:hover .arrow,
.btn-outline:hover .arrow {
  transform: translateX(4px);
}

.btn-block {
  display: flex;
  width: 100%;
  margin-bottom: 10px;
  padding: 13px 16px;
  font-size: 12.5px;
}
.btn-lg {
  padding: 15px 28px;
  font-size: 14px;
  flex: none;
}
.btn-ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 15px 28px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #fff;
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-decoration: none;
  cursor: pointer;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}
.btn-ghost:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.45);
  transform: translateY(-2px);
}
.card-footnote {
  margin-top: 12px;
  text-align: center;
  font-size: 11.5px;
  color: var(--muted);
}
:global(.dark .courses-page .card-footnote) {
  color: #94a3b8;
}

/* =========================================================
   TESTIMONIALS
========================================================= */
.testimonials {
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 72px auto 0;
  padding: 0 16px;
}
.testimonials-head {
  text-align: center;
  max-width: 640px;
  margin: 0 auto 36px;
}
.testimonials-title {
  margin-top: 16px;
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  font-weight: 900;
  letter-spacing: -0.02em;
  line-height: 1.15;
}
.grad-cyan {
  background: linear-gradient(100deg, #0891b2, #14b8a6 60%, #06b6d4);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.testimonials-sub {
  margin-top: 12px;
  font-size: 0.95rem;
  color: var(--muted);
}
:global(.dark .courses-page .testimonials-sub) {
  color: #94a3b8;
}

.testimonials-carousel {
  position: relative;
}
.testimonial-rail {
  display: flex;
  gap: 18px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding: 16px;
  padding: 8px 0 22px;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.testimonial-rail::-webkit-scrollbar {
  display: none;
}
.testimonial-card {
  flex-shrink: 0;
  width: 86vw;
  max-width: 420px;
  scroll-snap-align: center;
  position: relative;
  padding: 28px 24px 24px;
  border-radius: 24px;
  background: #fff;
  border: 1px solid rgba(226, 232, 240, 0.8);
  box-shadow: 0 18px 50px -18px rgba(15, 23, 42, 0.12);
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.4s ease;
}
:global(.dark .courses-page .testimonial-card) {
  background: #111827;
  border-color: rgba(51, 65, 85, 0.4);
  box-shadow: 0 18px 50px -18px rgba(0, 0, 0, 0.55);
}
.testimonial-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 26px 60px -20px rgba(6, 182, 212, 0.25);
}
.t-quote-mark {
  position: absolute;
  top: 8px;
  right: 24px;
  font-size: 84px;
  line-height: 1;
  font-family: Georgia, "Times New Roman", serif;
  color: rgba(6, 182, 212, 0.14);
  pointer-events: none;
  user-select: none;
}
.t-stars {
  display: flex;
  gap: 3px;
  color: #fbbf24;
  margin-bottom: 14px;
}
.t-stars svg {
  width: 15px;
  height: 15px;
}
.t-text {
  position: relative;
  font-size: 14px;
  line-height: 1.65;
  color: #334155;
  margin-bottom: 20px;
}
:global(.dark .courses-page .t-text) {
  color: #cbd5e1;
}
.t-user {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid rgba(15, 23, 42, 0.06);
}
:global(.dark .courses-page .t-user) {
  border-top-color: rgba(255, 255, 255, 0.06);
}
.t-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 14px;
  font-weight: 900;
  color: #fff;
  flex-shrink: 0;
  box-shadow: 0 6px 14px -4px rgba(15, 23, 42, 0.2);
}
.t-name {
  font-size: 13.5px;
  font-weight: 800;
  color: #0f172a;
}
:global(.dark .courses-page .t-name) {
  color: #f1f5f9;
}
.t-role {
  font-size: 11.5px;
  color: var(--muted);
  margin-top: 2px;
}
:global(.dark .courses-page .t-role) {
  color: #94a3b8;
}
.t-course {
  margin-left: auto;
  padding: 4px 10px;
  border-radius: 999px;
  background: #ecfeff;
  color: var(--cyan-deep);
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.04em;
  white-space: nowrap;
}
:global(.dark .courses-page .t-course) {
  background: rgba(8, 51, 68, 0.6);
  color: #67e8f9;
}

.testimonial-dots {
  display: flex;
  justify-content: center;
  gap: 6px;
  margin-top: 4px;
}
.t-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  border: none;
  background: rgba(148, 163, 184, 0.4);
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
}
.t-dot.active {
  width: 24px;
  background: linear-gradient(90deg, var(--cyan), var(--teal));
}

/* =========================================================
   FINAL CTA
========================================================= */
.final-cta {
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 72px auto 0;
  padding: 0 16px;
}
.final-cta-card {
  position: relative;
  overflow: hidden;
  border-radius: 32px;
  padding: 52px 28px;
  background: linear-gradient(110deg, #0f172a, #0b3b4a 55%, #0f4c5c);
  color: #fff;
  box-shadow: 0 30px 80px -30px rgba(11, 114, 133, 0.5);
  text-align: center;
}
.final-glow {
  position: absolute;
  top: -80px;
  left: 50%;
  transform: translateX(-50%);
  width: 460px;
  height: 460px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(34, 211, 238, 0.32), transparent 70%);
  filter: blur(60px);
  pointer-events: none;
}
.final-inner {
  position: relative;
  z-index: 2;
  max-width: 560px;
  margin: 0 auto;
}
.final-cta h3 {
  margin-top: 18px;
  font-size: clamp(1.5rem, 3vw, 2.1rem);
  font-weight: 900;
  letter-spacing: -0.02em;
}
.final-cta p {
  margin-top: 12px;
  font-size: 0.95rem;
  color: rgba(207, 250, 254, 0.85);
}
.final-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 28px;
}

/* =========================================================
   RESPONSIVE TWEAKS
========================================================= */
@media (max-width: 640px) {
  .hero-card {
    border-radius: 24px;
    padding: 34px 22px;
  }
  .hero-title {
    font-size: 2rem;
  }
  .hero-stats {
    gap: 8px;
  }
  .stat-card {
    padding: 12px 6px;
  }
  .stat-num {
    font-size: 1.05rem;
  }
  .final-cta-card {
    border-radius: 24px;
    padding: 40px 22px;
  }
  .final-actions {
    flex-direction: column;
  }
  .final-actions .btn-primary,
  .final-actions .btn-ghost {
    width: 100%;
  }
}

/* =========================================================
   REDUCED MOTION
========================================================= */
@media (prefers-reduced-motion: reduce) {
  .orb,
  .pill-shimmer,
  .pill-dot,
  .head-dot,
  .seats-dot,
  .card-image,
  .media-price,
  .card-index,
  .course-card,
  .testimonial-card,
  .arrow-btn {
    animation: none !important;
    transition: none !important;
  }
  .course-card:hover,
  .testimonial-card:hover {
    transform: none !important;
  }
}
</style>