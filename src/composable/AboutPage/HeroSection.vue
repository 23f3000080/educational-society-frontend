<template>
  <div class="about-page relative min-h-screen bg-[#fbf6ee] text-[#1a2a33] dark:bg-[#080e16] dark:text-[#dbeaf2] transition-colors duration-500">

    <!-- ================= HERO ================= -->
    <section class="relative overflow-hidden">
      <div class="pointer-events-none absolute inset-0 about-hero-bg"></div>
      <div class="pointer-events-none absolute inset-0 about-noise opacity-50"></div>
      <div class="pointer-events-none absolute -top-48 right-[-10%] h-[560px] w-[560px] rounded-full bg-gradient-to-br from-amber-400/30 to-orange-500/10 blur-[130px]"></div>
      <div class="pointer-events-none absolute bottom-[-30%] left-[-12%] h-[560px] w-[560px] rounded-full bg-gradient-to-br from-cyan-400/20 to-teal-500/10 blur-[130px]"></div>

      <div class="relative mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-24 lg:pb-28">
        <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">

          <!-- LEFT: Editorial copy -->
          <div class="lg:col-span-7">
            <span class="inline-flex items-center gap-2.5 rounded-full border border-amber-300/70 bg-amber-100/70 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-900 backdrop-blur sm:px-4 sm:text-[11px] dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-200">
              <span class="flex h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse"></span>
              Our Identity
            </span>

            <h1 class="mt-5 text-[2.1rem] font-black leading-[1.05] tracking-[-0.03em] text-[#101a22] sm:mt-6 sm:text-5xl md:text-6xl lg:text-[4.2rem] dark:text-white">
              Not just a
              <span class="relative inline-block">
                <span class="bg-gradient-to-r from-[#c2410c] via-[#ea580c] to-[#f59e0b] bg-clip-text text-transparent">coaching</span>
                <svg class="absolute -bottom-1.5 left-0 w-full sm:-bottom-2" height="7" viewBox="0 0 200 7" fill="none" preserveAspectRatio="none">
                  <path d="M2 5C40 2 80 2 100 3.5C140 5 170 5 198 3" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>
                </svg>
              </span>
              institute —
              <br class="hidden sm:block" />
              <span class="bg-gradient-to-r from-[#0e7490] via-[#0891b2] to-[#14b8a6] bg-clip-text text-transparent">a learning movement.</span>
            </h1>

            <p class="mt-5 max-w-xl text-[15px] leading-[1.7] text-slate-600 sm:mt-7 sm:text-[17px] sm:leading-[1.75] dark:text-slate-300">
              Educational Society is built around <strong class="font-semibold text-slate-900 dark:text-white">mentorship, discipline, and outcome-focused learning</strong>. We help students transform potential into real performance — with structure, guidance, and accountability at every step.
            </p>

            <!-- Trust row -->
            <div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm sm:mt-8 sm:gap-x-6">
              <div class="flex items-center gap-3">
                <div class="flex -space-x-2">
                  <span class="grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-gradient-to-br from-amber-400 to-orange-500 text-[10px] font-black text-white sm:h-9 sm:w-9 sm:text-[11px] dark:border-[#0f1a27]">A</span>
                  <span class="grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-gradient-to-br from-cyan-400 to-teal-500 text-[10px] font-black text-white sm:h-9 sm:w-9 sm:text-[11px] dark:border-[#0f1a27]">P</span>
                  <span class="grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-gradient-to-br from-violet-400 to-fuchsia-500 text-[10px] font-black text-white sm:h-9 sm:w-9 sm:text-[11px] dark:border-[#0f1a27]">R</span>
                </div>
                <span class="text-xs font-semibold text-slate-600 sm:text-sm dark:text-slate-400">Live online mentoring</span>
              </div>
              <div class="flex items-center gap-1.5 text-xs font-bold text-amber-600 sm:text-sm dark:text-amber-400">
                <svg class="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.975a1 1 0 00.95.69h4.184c.969 0 1.371 1.24.588 1.81l-3.39 2.463a1 1 0 00-.364 1.118l1.287 3.974c.3.921-.755 1.688-1.54 1.118l-3.39-2.463a1 1 0 00-1.176 0l-3.39 2.463c-.784.57-1.838-.197-1.539-1.118l1.287-3.974a1 1 0 00-.364-1.118L2.04 9.402c-.783-.57-.38-1.81.588-1.81h4.184a1 1 0 00.95-.69l1.287-3.975z"/></svg>
                Practical learning
              </div>
            </div>

            <!-- CTAs -->
            <div class="mt-7 flex flex-col gap-2.5 sm:mt-9 sm:flex-row sm:gap-3">
              <router-link to="/courses" class="group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#101a22] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-slate-900/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-black hover:shadow-2xl sm:w-auto sm:px-7 sm:py-4 dark:bg-amber-500 dark:text-[#1b1308] dark:hover:bg-amber-400">
                Explore Courses
                <svg class="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </router-link>
              <router-link to="/contact" class="group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-slate-300 bg-white/70 px-6 py-3.5 text-sm font-bold text-slate-700 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-white hover:shadow-md sm:w-auto sm:px-7 sm:py-4 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-200 dark:hover:border-slate-600">
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
                Talk to a mentor
              </router-link>
            </div>

            <!-- Stats strip -->
            <dl class="mt-8 grid grid-cols-3 gap-3 border-t border-slate-300/60 pt-5 sm:mt-10 sm:gap-4 sm:pt-6 dark:border-slate-700/60">
              <div>
                <dt class="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500 sm:text-[11px] sm:tracking-[0.16em] dark:text-slate-400">Learning Model</dt>
                <dd class="mt-1 text-xl font-black tracking-tight text-slate-900 sm:text-2xl dark:text-white">Online</dd>
              </div>
              <div>
                <dt class="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500 sm:text-[11px] sm:tracking-[0.16em] dark:text-slate-400">Audience</dt>
                <dd class="mt-1 text-xl font-black tracking-tight text-slate-900 sm:text-2xl dark:text-white">India</dd>
              </div>
              <div>
                <dt class="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500 sm:text-[11px] sm:tracking-[0.16em] dark:text-slate-400">Method</dt>
                <dd class="mt-1 text-xl font-black tracking-tight text-slate-900 sm:text-2xl dark:text-white">3 Pillars</dd>
              </div>
            </dl>
          </div>

          <!-- RIGHT: VIDEO (larger on desktop, mobile friendly) -->
          <div class="lg:col-span-5">
            <div class="relative mx-auto w-full max-w-lg lg:max-w-none">
              <!-- Outer glow -->
              <div class="absolute -inset-2 rounded-[2.5rem] bg-gradient-to-br from-amber-400/40 via-orange-400/20 to-cyan-400/30 opacity-70 blur-2xl"></div>

              <!-- Video frame -->
              <div class="relative overflow-hidden rounded-[1.5rem] border border-slate-200/70 bg-slate-950 p-2 shadow-2xl shadow-slate-900/40 sm:rounded-[2rem] dark:border-slate-700/70">
                <!-- Inset ring -->
                <div class="pointer-events-none absolute inset-0 z-10 rounded-[1.5rem] ring-1 ring-inset ring-white/10 sm:rounded-[2rem]"></div>

                <!-- Responsive video -->
                <div class="relative aspect-video w-full overflow-hidden rounded-xl bg-black sm:aspect-[16/10] lg:aspect-[16/11] lg:min-h-[440px]">
                  <video
                    ref="videoRef"
                    class="absolute inset-0 h-full w-full object-contain"
                    autoplay
                    muted
                    loop
                    playsinline
                    preload="auto"
                    poster="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&auto=format&fit=crop&q=70"
                    aria-label="Educational Society brand presentation"
                    @loadedmetadata="onVideoMeta"
                  >
                    <source src="https://curlywave-media-assets.s3.eu-north-1.amazonaws.com/curlywave_store/Brand_presentation_ES.mp4" type="video/mp4" />
                    Your browser does not support HTML video.
                  </video>
                </div>

                <!-- Bottom info bar -->
                <div class="flex items-center justify-between gap-3 border-t border-white/10 bg-slate-950/80 px-4 py-3 backdrop-blur sm:px-5 sm:py-4">
                  <div class="min-w-0">
                    <p class="truncate text-[13px] font-bold text-white sm:text-sm">Educational Society</p>
                  </div>
                  <button
                    type="button"
                    @click="toggleMute"
                    class="shrink-0 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20 active:scale-95"
                    :aria-label="isMuted ? 'Unmute video' : 'Mute video'"
                  >
                    <svg v-if="isMuted" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>
                    <svg v-else class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= STORY + VALUES ================= -->
    <section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div class="grid gap-6 sm:gap-8 lg:grid-cols-12">

        <!-- Story -->
        <article class="group relative overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-900/5 transition-all duration-500 hover:shadow-2xl sm:rounded-[2rem] sm:p-10 lg:col-span-7 dark:border-slate-700/70 dark:bg-slate-900/70">
          <div class="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gradient-to-br from-cyan-400/20 to-teal-500/10 blur-3xl transition-opacity duration-700 group-hover:opacity-100 opacity-70"></div>

          <div class="relative">
            <span class="inline-flex items-center gap-2.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-cyan-700 sm:text-[11px] sm:tracking-[0.22em] dark:text-cyan-400">
              <span class="flex h-2 w-2 rounded-full bg-cyan-500 animate-pulse"></span>
              Our Journey
            </span>
            <h2 class="mt-3 text-2xl font-black tracking-tight text-[#0f2b36] sm:mt-4 sm:text-4xl dark:text-[#e4f7ff]">Our Story</h2>

            <div class="mt-5 space-y-3.5 text-[15px] leading-[1.75] text-slate-600 sm:mt-6 sm:space-y-4 sm:text-[15.5px] sm:leading-[1.8] dark:text-slate-300">
              <p>
                Educational Society began with one belief — <strong class="font-semibold text-slate-900 dark:text-white">quality education shouldn't depend on your pin code</strong>. We built a learning ecosystem where students everywhere can access clear concepts, regular guidance, and confidence-building practice.
              </p>
              <p>
                Today, we blend foundational teaching with modern tools to make every class more engaging, measurable, and impactful.
              </p>
            </div>

            <div class="mt-7 grid grid-cols-3 gap-3 border-t border-slate-200 pt-5 sm:mt-8 sm:gap-4 sm:pt-6 dark:border-slate-700">
              <div>
                <p class="text-xl font-black tracking-tight text-cyan-700 sm:text-2xl dark:text-cyan-400">1:1</p>
                <p class="mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-500 sm:text-[10px] sm:tracking-[0.14em] dark:text-slate-400">Mentor Focus</p>
              </div>
              <div>
                <p class="text-xl font-black tracking-tight text-cyan-700 sm:text-2xl dark:text-cyan-400">100%</p>
                <p class="mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-500 sm:text-[10px] sm:tracking-[0.14em] dark:text-slate-400">Online Access</p>
              </div>
              <div>
                <p class="text-xl font-black tracking-tight text-cyan-700 sm:text-2xl dark:text-cyan-400">365d</p>
                <p class="mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-500 sm:text-[10px] sm:tracking-[0.14em] dark:text-slate-400">Learning Support</p>
              </div>
            </div>
          </div>
        </article>

        <!-- Values -->
        <article class="relative overflow-hidden rounded-[1.75rem] border border-amber-200/70 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100/70 p-6 shadow-xl shadow-amber-900/5 sm:rounded-[2rem] sm:p-10 lg:col-span-5 dark:border-amber-400/20 dark:from-amber-950/40 dark:via-orange-950/25 dark:to-amber-900/20">
          <div class="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gradient-to-br from-amber-400/30 to-orange-500/20 blur-3xl"></div>

          <div class="relative">
            <span class="inline-flex items-center gap-2.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-700 sm:text-[11px] sm:tracking-[0.22em] dark:text-amber-300">
              <span class="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
              What we stand for
            </span>
            <h3 class="mt-3 text-xl font-black tracking-tight text-[#5e3e12] sm:mt-4 sm:text-3xl dark:text-amber-100">Our Core Values</h3>

            <ul class="mt-6 space-y-2.5 sm:mt-7 sm:space-y-3">
              <li v-for="(value, idx) in values" :key="value.title" class="group/item flex gap-3 rounded-2xl border border-amber-200/60 bg-white/70 p-3.5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-md sm:gap-4 sm:p-4 dark:border-amber-500/10 dark:bg-black/20 dark:hover:bg-black/30">
                <span class="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-[11px] font-black text-white shadow-md sm:h-10 sm:w-10 sm:text-xs">
                  {{ String(idx + 1).padStart(2, '0') }}
                </span>
                <div class="min-w-0">
                  <p class="text-[14px] font-bold text-[#4c3415] sm:text-[15px] dark:text-amber-100">{{ value.title }}</p>
                  <p class="mt-0.5 text-[12.5px] leading-relaxed text-[#6a4a24]/90 sm:mt-1 sm:text-[13px] dark:text-amber-100/70">{{ value.desc }}</p>
                </div>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </section>

    <!-- ================= GALLERY ================= -->
    <section class="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8">
      <div class="mb-8 flex flex-col items-start justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end sm:gap-6">
        <div>
          <span class="inline-flex items-center gap-2.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-cyan-700 sm:text-[11px] sm:tracking-[0.22em] dark:text-cyan-400">
            <span class="flex h-2 w-2 rounded-full bg-cyan-500 animate-pulse"></span>
            Inside our classrooms
          </span>
          <h2 class="mt-2.5 text-2xl font-black tracking-tight text-[#0f2b36] sm:mt-3 sm:text-4xl dark:text-[#e4f7ff]">The learning experience</h2>
        </div>
        <p class="max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Every session is designed to be engaging, interactive, and outcome-driven — not passive.
        </p>
      </div>

      <div class="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <!-- Big feature card -->
        <figure class="group relative col-span-1 overflow-hidden rounded-[1.75rem] shadow-lg shadow-slate-900/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl sm:col-span-2 sm:rounded-[2rem] lg:col-span-1 lg:row-span-2">
          <div class="relative h-72 overflow-hidden sm:h-full sm:min-h-[420px]">
            <img :src="gallery[0].img" :alt="gallery[0].alt" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent"></div>
          </div>
          <figcaption class="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
            <span class="text-[9px] font-extrabold uppercase tracking-[0.2em] text-cyan-200 sm:text-[10px] sm:tracking-[0.22em]">{{ gallery[0].tag }}</span>
            <h3 class="mt-1 text-xl font-black tracking-tight sm:mt-1.5 sm:text-2xl">{{ gallery[0].title }}</h3>
            <p class="mt-1.5 max-w-sm text-[13px] text-white/80 sm:mt-2 sm:text-sm">{{ gallery[0].desc }}</p>
          </figcaption>
        </figure>

        <!-- Smaller cards -->
        <figure v-for="item in gallery.slice(1)" :key="item.title" class="group relative overflow-hidden rounded-[1.75rem] shadow-lg shadow-slate-900/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl sm:rounded-[2rem]">
          <div class="relative h-52 overflow-hidden sm:h-64">
            <img :src="item.img" :alt="item.alt" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"></div>
          </div>
          <figcaption class="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
            <span class="text-[9px] font-extrabold uppercase tracking-[0.2em] sm:text-[10px] sm:tracking-[0.22em]" :class="item.tagColor">{{ item.tag }}</span>
            <h3 class="mt-1 text-lg font-black tracking-tight sm:mt-1.5 sm:text-xl">{{ item.title }}</h3>
          </figcaption>
        </figure>
      </div>
    </section>

    <!-- ================= CTA ================= -->
    <section class="mx-4 mb-8 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#0a3d4f] via-[#0d5c6e] to-[#e66a3a] px-5 py-12 text-center text-white shadow-2xl relative sm:mx-6 sm:mb-12 sm:rounded-[2rem] sm:px-6 sm:py-16 lg:mx-8">
      <div class="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>
      <div class="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl"></div>
      <div class="absolute inset-0 opacity-[0.07]" style="background-image: linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px); background-size: 48px 48px; mask-image: radial-gradient(ellipse at center, black 30%, transparent 75%); -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 75%);"></div>

      <div class="relative mx-auto max-w-3xl">
        <span class="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-yellow-200 backdrop-blur-md sm:px-4 sm:text-[11px] sm:tracking-[0.22em]">
          <span class="relative flex h-1.5 w-1.5 rounded-full bg-yellow-300 animate-pulse"></span>
          Ready to begin?
        </span>

        <h2 class="mt-5 text-2xl font-black tracking-tight sm:mt-6 sm:text-4xl lg:text-5xl">Let's build your success story.</h2>
        <p class="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-white/90 sm:mt-4 sm:text-lg">
          Start your journey with a learning experience built around guidance, consistency, and growth.
        </p>

        <div class="mt-7 flex flex-col items-center justify-center gap-2.5 sm:mt-9 sm:flex-row sm:gap-3">
          <router-link to="/signup" class="group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-white px-7 py-3.5 text-sm font-bold text-[#0a3d4f] shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-2xl sm:w-auto sm:px-8 sm:py-4">
            Get started today
            <svg class="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
          </router-link>
          <router-link to="/contact" class="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20 sm:w-auto sm:px-8 sm:py-4">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            Contact us
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const videoRef = ref(null);
const isMuted = ref(true);

function toggleMute() {
  const v = videoRef.value;
  if (!v) return;
  v.muted = !v.muted;
  isMuted.value = v.muted;
  if (!v.muted && v.paused) v.play().catch(() => {});
}

function onVideoMeta() {
  const v = videoRef.value;
  if (!v) return;
  v.addEventListener("volumechange", () => { isMuted.value = v.muted; });
  if (v.paused) v.play().catch(() => {});
}

onMounted(() => {
  const v = videoRef.value;
  if (!v) return;
  v.muted = true;
  v.play().catch(() => {});
});

const values = [
  { title: "Student First", desc: "Every decision starts with what helps students learn better." },
  { title: "Clarity Over Complexity", desc: "We simplify difficult concepts without compromising depth." },
  { title: "Consistency Wins", desc: "Regular practice and feedback drive long-term success." },
];

const gallery = [
  {
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&auto=format&fit=crop&q=75",
    alt: "Students studying together in a small group session",
    tag: "Focused Learning",
    title: "Small Batch Sessions",
    desc: "Close-knit classes with direct mentor attention so no learner gets left behind.",
    tagColor: "text-cyan-200",
  },
  {
    img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&auto=format&fit=crop&q=75",
    alt: "Teacher guiding a student one-on-one in a classroom",
    tag: "Mentorship",
    title: "One-on-One Guidance",
    tagColor: "text-amber-200",
  },
  {
    img: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&auto=format&fit=crop&q=75",
    alt: "Indian students collaborating in a classroom",
    tag: "Community",
    title: "Peer-to-Peer Growth",
    tagColor: "text-teal-200",
  },
];
</script>

<style scoped>
.about-hero-bg {
  background:
    radial-gradient(ellipse 80% 60% at 20% 0%, #fff7e6 0%, transparent 60%),
    radial-gradient(ellipse 70% 60% at 90% 10%, #ffe6c7 0%, transparent 55%),
    radial-gradient(ellipse 70% 60% at 50% 100%, #e0f2fe 0%, transparent 60%),
    #fbf6ee;
}
.dark .about-hero-bg {
  background:
    radial-gradient(ellipse 80% 60% at 20% 0%, #0f1a2b 0%, transparent 60%),
    radial-gradient(ellipse 70% 60% at 90% 10%, #1a1207 0%, transparent 55%),
    radial-gradient(ellipse 70% 60% at 50% 100%, #06222e 0%, transparent 60%),
    #080e16;
}
.about-noise {
  background-image: radial-gradient(rgba(17, 24, 39, 0.055) 1px, transparent 1px);
  background-size: 15px 15px;
}
.dark .about-noise {
  background-image: radial-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px);
}

.about-page a:focus-visible,
.about-page button:focus-visible {
  outline: 2px solid #ea580c;
  outline-offset: 2px;
  border-radius: 9999px;
}

/* Prevent horizontal scroll from absolute orbs */
.about-page {
  overflow-x: hidden;
}
</style>