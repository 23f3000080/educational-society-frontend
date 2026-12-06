<template>
  <div class="relative min-h-screen bg-[#f7f5ff] text-slate-900 transition-colors duration-500 selection:bg-violet-500/25 dark:bg-[#08070f] dark:text-slate-100">

    <!-- Ambient aurora -->
    <div class="pointer-events-none fixed inset-0 overflow-hidden">
      <div class="absolute -top-40 -left-32 h-[460px] w-[460px] rounded-full bg-violet-400/20 blur-[130px] dark:bg-violet-600/10"></div>
      <div class="absolute -top-20 right-0 h-[380px] w-[380px] rounded-full bg-cyan-300/20 blur-[120px] dark:bg-cyan-500/10"></div>
      <div class="absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-fuchsia-300/15 blur-[120px] dark:bg-fuchsia-500/10"></div>
    </div>

    <!-- ============ HEADER ============ -->
    <header class="sticky top-0 z-40 border-b border-white/60 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-[#08070f]/80">
      <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-3 py-3 sm:px-6 sm:py-4">
        <div class="min-w-0">
          <router-link to="/employee/dashboard" class="inline-flex items-center gap-2 text-base font-extrabold tracking-tight sm:text-lg">
            <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white shadow-md shadow-violet-500/30">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
            </span>
            <span class="bg-gradient-to-r from-violet-700 via-fuchsia-600 to-cyan-600 bg-clip-text text-transparent dark:from-violet-300 dark:via-fuchsia-300 dark:to-cyan-300">Educational Society</span>
          </router-link>
          <p class="ml-10 mt-0.5 hidden text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:block">Employee portal</p>
        </div>
        <div class="flex items-center gap-2.5 sm:gap-3">
          <div class="hidden text-right sm:block">
            <p class="truncate text-sm font-bold">{{ employee?.name || 'Employee' }}</p>
            <p class="text-[11px] text-slate-500 dark:text-slate-400">{{ employee?.employee_id }}</p>
          </div>
          <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-600 text-xs font-black text-white shadow-md shadow-violet-500/30">
            {{ (employee?.name || 'E').charAt(0).toUpperCase() }}
          </span>
        </div>
      </div>
    </header>

    <!-- ============ MAIN LAYOUT ============ -->
    <div class="relative mx-auto grid max-w-7xl gap-4 px-3 py-4 sm:px-6 sm:py-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-6">

      <!-- ============ SIDEBAR NAV (desktop) ============ -->
      <nav aria-label="Employee navigation" class="hidden lg:block">
        <div class="sticky top-24 space-y-1 rounded-2xl border border-white/60 bg-white/70 p-2 shadow-lg shadow-violet-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="group flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-300"
            :class="route.path === item.path
              ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-500/30'
              : 'text-slate-600 hover:bg-violet-50 hover:text-violet-700 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-violet-300'"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="shrink-0"><circle cx="12" cy="12" r="9"></circle></svg>
            {{ item.label }}
          </router-link>
          <div class="my-1 border-t border-slate-200/60 dark:border-white/10"></div>
          <button class="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10" @click="logout">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            Log out
          </button>
        </div>
      </nav>

      <!-- ============ MOBILE NAV PILLS ============ -->
      <div class="lg:hidden -mx-3 overflow-x-auto px-3 pb-1 scrollbar-hide">
        <nav class="flex gap-1.5" aria-label="Employee navigation">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-300"
            :class="route.path === item.path
              ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-500/30'
              : 'border border-white/60 bg-white/70 text-slate-600 backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-slate-300'"
          >{{ item.label }}</router-link>
          <button class="shrink-0 rounded-full border border-rose-200/70 bg-rose-50/70 px-3.5 py-1.5 text-xs font-bold text-rose-600 backdrop-blur-md dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400" @click="logout">Log out</button>
        </nav>
      </div>

      <!-- ============ MAIN CONTENT ============ -->
      <main class="min-w-0">

        <!-- Page header -->
        <div class="reveal mb-5">
          <p class="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-violet-200/60 bg-white/60 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-violet-700 backdrop-blur-md dark:border-violet-400/20 dark:bg-white/5 dark:text-violet-300">
            <span class="h-1 w-1 rounded-full bg-violet-500"></span>
            {{ section }}
          </p>
          <h1 class="text-2xl font-extrabold tracking-tight sm:text-3xl">
            <span class="bg-gradient-to-r from-violet-700 via-fuchsia-600 to-cyan-600 bg-clip-text text-transparent dark:from-violet-300 dark:via-fuchsia-300 dark:to-cyan-300">{{ pageTitle }}</span>
          </h1>
          <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">{{ pageDescription }}</p>
        </div>

        <!-- Alerts -->
        <Transition name="drop">
          <div v-if="error" role="alert" class="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-200/70 bg-rose-50/70 px-4 py-3 text-sm text-rose-700 shadow-lg shadow-rose-500/10 backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-200">
            <svg class="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v4M12 16h.01"></path></svg>
            <span class="flex-1 font-medium">{{ error }}</span>
          </div>
        </Transition>
        <Transition name="drop">
          <div v-if="notice" role="status" class="mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-200/70 bg-emerald-50/70 px-4 py-3 text-sm text-emerald-700 shadow-lg shadow-emerald-500/10 backdrop-blur-md dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-200">
            <svg class="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span class="flex-1 font-medium">{{ notice }}</span>
          </div>
        </Transition>

        <!-- Loading -->
        <div v-if="loading" class="flex items-center gap-3 rounded-2xl border border-violet-200/50 bg-white/70 p-6 text-sm text-violet-700 shadow-lg shadow-violet-500/5 backdrop-blur-xl dark:border-violet-400/20 dark:bg-white/5 dark:text-violet-200">
          <span class="relative flex h-5 w-5">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-500 opacity-60"></span>
            <span class="relative inline-flex h-5 w-5 animate-spin rounded-full border-2 border-violet-300 border-t-violet-600 dark:border-violet-400/30 dark:border-t-violet-400"></span>
          </span>
          <span class="font-semibold">Loading your information...</span>
        </div>

        <!-- ============ DASHBOARD ============ -->
        <template v-else-if="section === 'dashboard'">
          <!-- Hero card -->
          <section class="reveal relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 via-fuchsia-600 to-cyan-500 p-5 text-white shadow-xl shadow-violet-500/25 sm:p-7">
            <div class="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl"></div>
            <div class="absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-white/5 blur-2xl"></div>
            <div class="relative">
              <p class="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold backdrop-blur-sm">
                <span class="relative flex h-1.5 w-1.5">
                  <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75"></span>
                  <span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-white"></span>
                </span>
                {{ dashboard?.date }} · {{ dashboard?.time }} IST
              </p>
              <h2 class="mt-3 text-xl font-black tracking-tight sm:text-2xl">Welcome, {{ employee?.name }} 👋</h2>
              <p class="mt-1 text-sm text-white/80">{{ employee?.designation }} <span v-if="employee?.department">· {{ employee.department }}</span></p>
              <p class="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-bold backdrop-blur-sm">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                ID: {{ employee?.employee_id }}
              </p>
            </div>
          </section>

          <!-- Stat cards -->
          <section class="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:grid-cols-2 sm:gap-3 xl:grid-cols-4">
            <article
              v-for="(card, i) in dashboardCards"
              :key="card.label"
              class="reveal group relative overflow-hidden rounded-2xl border border-white/60 bg-white/70 p-4 shadow-lg shadow-violet-500/5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.04]"
              :style="{ transitionDelay: `${i * 40}ms` }"
            >
              <div class="absolute -right-6 -top-6 h-16 w-16 rounded-full blur-2xl transition-all duration-500 group-hover:scale-150"
                :class="i % 4 === 0 ? 'bg-violet-400/30' : i % 4 === 1 ? 'bg-cyan-400/30' : i % 4 === 2 ? 'bg-emerald-400/30' : 'bg-amber-400/30'"
              ></div>
              <p class="relative text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{{ card.label }}</p>
              <p class="relative mt-1.5 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">{{ card.value }}</p>
            </article>
          </section>

          <!-- Actions -->
          <section class="reveal mt-4 flex flex-wrap gap-2 sm:mt-5 sm:gap-3">
            <button class="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-violet-500/30 transition-all hover:shadow-lg hover:shadow-violet-500/50 disabled:cursor-not-allowed disabled:opacity-50" :disabled="!!dashboard?.attendance?.check_in && !dashboard?.attendance?.check_out" @click="markAttendance('check-in')">
              <span class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
              <svg class="relative" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              <span class="relative">Check-in</span>
            </button>
            <button class="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-violet-300/70 bg-white/70 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-violet-700 backdrop-blur-md transition-all hover:border-violet-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-violet-400/30 dark:bg-white/5 dark:text-violet-300" :disabled="!dashboard?.attendance?.check_in || !!dashboard?.attendance?.check_out" @click="markAttendance('check-out')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
              Check-out
            </button>
            <router-link to="/employee/leaves" class="inline-flex items-center justify-center gap-2 rounded-xl border border-white/60 bg-white/70 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-slate-700 backdrop-blur-md transition-all hover:border-amber-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              Apply leave
            </router-link>
            <router-link to="/employee/queries" class="inline-flex items-center justify-center gap-2 rounded-xl border border-white/60 bg-white/70 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-slate-700 backdrop-blur-md transition-all hover:border-cyan-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
              Raise query
            </router-link>
          </section>

          <!-- Announcements -->
          <section class="reveal mt-4 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-lg shadow-violet-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] sm:mt-5 sm:p-5">
            <div class="mb-3 flex items-center gap-2">
              <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-fuchsia-500 to-rose-500 text-white shadow-md shadow-fuchsia-500/25">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 11l18-5v12L3 14v-3z"></path><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"></path></svg>
              </span>
              <h2 class="text-base font-bold sm:text-lg">Company announcements</h2>
            </div>
            <p v-if="!announcements.length" class="rounded-xl border border-dashed border-slate-300/70 p-6 text-center text-sm text-slate-500 dark:border-white/10">No announcements yet.</p>
            <div v-else class="space-y-2">
              <article v-for="announcement in announcements" :key="announcement.id" class="group rounded-xl border border-slate-200/50 bg-white/50 p-3 transition-colors hover:border-violet-300/60 hover:bg-violet-50/40 dark:border-white/5 dark:bg-white/[0.02] dark:hover:border-violet-400/30 dark:hover:bg-violet-500/5">
                <h3 class="text-sm font-bold text-slate-800 dark:text-slate-100">{{ announcement.title }}</h3>
                <p class="mt-1 whitespace-pre-line text-xs text-slate-600 dark:text-slate-300 sm:text-sm">{{ announcement.message }}</p>
              </article>
            </div>
          </section>

          <!-- Balance + Holidays -->
          <section class="mt-4 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4">
            <article class="reveal rounded-2xl border border-white/60 bg-white/70 p-4 shadow-lg shadow-emerald-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] sm:p-5">
              <div class="mb-3 flex items-center gap-2">
                <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/25">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 12l2 2 4-4"></path><circle cx="12" cy="12" r="9"></circle></svg>
                </span>
                <h2 class="text-base font-bold">Leave balance</h2>
              </div>
              <div v-for="balance in dashboard?.leave_balances || []" :key="balance.leave_type" class="flex items-center justify-between border-b border-slate-200/50 py-2 last:border-0 dark:border-white/5">
                <span class="text-sm font-medium text-slate-600 dark:text-slate-300">{{ balance.leave_type }}</span>
                <span class="rounded-lg bg-emerald-100/70 px-2 py-0.5 text-xs font-black text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">{{ balance.available_days }} days</span>
              </div>
              <p v-if="!dashboard?.leave_balances?.length" class="py-3 text-center text-xs text-slate-500">No leave policy is configured yet.</p>
            </article>
            <article class="reveal rounded-2xl border border-white/60 bg-white/70 p-4 shadow-lg shadow-amber-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] sm:p-5">
              <div class="mb-3 flex items-center gap-2">
                <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-md shadow-amber-500/25">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="12 2 15 8 22 9 17 14 18 21 12 18 6 21 7 14 2 9 9 8 12 2"></polygon></svg>
                </span>
                <h2 class="text-base font-bold">Upcoming holidays</h2>
              </div>
              <div v-for="holiday in dashboard?.upcoming_holidays || []" :key="holiday.date" class="flex items-center justify-between border-b border-slate-200/50 py-2 last:border-0 dark:border-white/5">
                <span class="text-sm font-medium text-slate-600 dark:text-slate-300">{{ holiday.name }}</span>
                <time class="text-xs font-bold text-slate-500 dark:text-slate-400">{{ holiday.date }}</time>
              </div>
              <p v-if="!dashboard?.upcoming_holidays?.length" class="py-3 text-center text-xs text-slate-500">No holidays configured.</p>
            </article>
          </section>
        </template>

        <!-- ============ ATTENDANCE ============ -->
        <template v-else-if="section === 'attendance'">
          <div class="reveal mb-4 flex flex-wrap items-end gap-2 rounded-2xl border border-white/60 bg-white/70 p-3 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] sm:gap-3 sm:p-4">
            <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400">Month
              <input v-model.number="attendanceMonth" type="number" min="1" max="12" class="mt-1 block w-20 rounded-lg border border-slate-200/70 bg-white/70 px-2 py-1.5 text-sm font-medium outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 dark:border-white/10 dark:bg-white/5 dark:text-white" />
            </label>
            <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400">Year
              <input v-model.number="attendanceYear" type="number" min="2020" class="mt-1 block w-24 rounded-lg border border-slate-200/70 bg-white/70 px-2 py-1.5 text-sm font-medium outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 dark:border-white/10 dark:bg-white/5 dark:text-white" />
            </label>
            <button class="rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3 py-2 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-violet-500/25 transition-all hover:shadow-lg" @click="loadAttendance">Filter</button>
            <button class="rounded-lg border border-slate-200/70 bg-white/70 px-3 py-2 text-xs font-black uppercase tracking-wider text-slate-700 transition-colors hover:border-violet-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-300" @click="downloadAttendance">Export CSV</button>
          </div>

          <!-- Mobile card list -->
          <div class="sm:hidden space-y-2">
            <div v-for="row in attendance" :key="`m-${row.id}`" class="reveal rounded-xl border border-white/60 bg-white/70 p-3 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
              <div class="flex items-center justify-between">
                <p class="text-sm font-bold">{{ row.date }}</p>
                <span class="rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wider"
                  :class="row.status === 'present' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300' : row.status === 'absent' ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300' : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'"
                >{{ row.status.replaceAll('_', ' ') }}</span>
              </div>
              <div class="mt-2 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span class="inline-flex items-center gap-1"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>{{ displayTime(row.check_in) }}</span>
                <span class="inline-flex items-center gap-1"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>{{ displayTime(row.check_out) }}</span>
                <span class="ml-auto rounded-md bg-violet-100/70 px-1.5 py-0.5 font-bold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">{{ duration(row.total_minutes) }}</span>
              </div>
            </div>
            <p v-if="!attendance.length" class="rounded-xl border border-dashed border-slate-300/70 p-6 text-center text-sm text-slate-500 dark:border-white/10">No attendance records for this period.</p>
          </div>

          <!-- Desktop table -->
          <div class="reveal hidden overflow-hidden rounded-2xl border border-white/60 bg-white/70 shadow-lg shadow-violet-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] sm:block">
            <table class="w-full text-left text-sm">
              <thead class="bg-violet-50/60 text-[10px] uppercase tracking-wider text-slate-500 dark:bg-white/5 dark:text-slate-400">
                <tr><th class="p-3 font-bold">Date</th><th class="p-3 font-bold">Check-in</th><th class="p-3 font-bold">Check-out</th><th class="p-3 font-bold">Duration</th><th class="p-3 font-bold">Status</th></tr>
              </thead>
              <tbody class="divide-y divide-slate-200/60 dark:divide-white/5">
                <tr v-for="row in attendance" :key="row.id" class="transition-colors hover:bg-violet-50/40 dark:hover:bg-white/[0.03]">
                  <td class="p-3 font-semibold">{{ row.date }}</td>
                  <td class="p-3 text-slate-500 dark:text-slate-400">{{ displayTime(row.check_in) }}</td>
                  <td class="p-3 text-slate-500 dark:text-slate-400">{{ displayTime(row.check_out) }}</td>
                  <td class="p-3"><span class="rounded-md bg-violet-100/70 px-2 py-0.5 text-xs font-bold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">{{ duration(row.total_minutes) }}</span></td>
                  <td class="p-3">
                    <span class="rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wider"
                      :class="row.status === 'present' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300' : row.status === 'absent' ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300' : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'"
                    >{{ row.status.replaceAll('_', ' ') }}</span>
                  </td>
                </tr>
                <tr v-if="!attendance.length"><td colspan="5" class="p-8 text-center text-sm text-slate-500">No attendance records for this period.</td></tr>
              </tbody>
            </table>
          </div>

          <!-- Correction form -->
          <form class="reveal mt-5 grid gap-3 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-lg shadow-violet-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] sm:grid-cols-2 sm:p-5" @submit.prevent="requestCorrection">
            <div class="sm:col-span-2 flex items-center gap-2">
              <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-sky-500 text-white shadow-md shadow-cyan-500/25">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"></path></svg>
              </span>
              <h2 class="text-base font-bold">Request an attendance correction</h2>
            </div>
            <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400">Attendance record
              <select v-model="correctionForm.attendance_id" required class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 dark:border-white/10 dark:bg-[#12111c] dark:text-white">
                <option value="">Select date</option>
                <option v-for="row in attendance" :key="row.id" :value="row.id">{{ row.date }}</option>
              </select>
            </label>
            <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400">Correction type
              <select v-model="correctionForm.correction_type" class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 dark:border-white/10 dark:bg-[#12111c] dark:text-white">
                <option value="missed_check_in">Missed check-in</option>
                <option value="missed_check_out">Missed check-out</option>
                <option value="incorrect_status">Incorrect status</option>
                <option value="incorrect_hours">Incorrect working hours</option>
                <option value="technical_issue">Technical issue</option>
                <option value="other">Other</option>
              </select>
            </label>
            <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400">Requested check-in
              <input v-model="correctionForm.requested_check_in" type="datetime-local" class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 dark:border-white/10 dark:bg-white/5 dark:text-white" />
            </label>
            <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400">Requested check-out
              <input v-model="correctionForm.requested_check_out" type="datetime-local" class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 dark:border-white/10 dark:bg-white/5 dark:text-white" />
            </label>
            <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400 sm:col-span-2">Reason
              <textarea v-model.trim="correctionForm.reason" required rows="2" class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 dark:border-white/10 dark:bg-white/5 dark:text-white"></textarea>
            </label>
            <button class="group relative overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-violet-500/25 transition-all hover:shadow-lg sm:col-span-2">
              <span class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
              <span class="relative">Submit correction request</span>
            </button>
          </form>
        </template>

        <!-- ============ LEAVES ============ -->
        <template v-else-if="section === 'leaves'">
          <form class="reveal mb-5 grid gap-3 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-lg shadow-amber-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] sm:grid-cols-2 sm:p-5" @submit.prevent="applyLeave">
            <div class="sm:col-span-2 flex items-center gap-2">
              <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-md shadow-amber-500/25">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2v20M2 12h20"></path></svg>
              </span>
              <h2 class="text-base font-bold">Apply for leave</h2>
            </div>
            <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400">Leave type
              <select v-model="leaveForm.leave_type_id" required class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 dark:border-white/10 dark:bg-[#12111c] dark:text-white">
                <option value="">Select type</option>
                <option v-for="type in leaveTypes" :key="type.id" :value="type.id">{{ type.name }}</option>
              </select>
            </label>
            <label class="flex items-center gap-2 self-end rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium dark:border-white/10 dark:bg-white/5">
              <input v-model="leaveForm.half_day" type="checkbox" class="h-4 w-4 rounded accent-amber-500" /> Half day
            </label>
            <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400">Start date
              <input v-model="leaveForm.start_date" type="date" required class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 dark:border-white/10 dark:bg-white/5 dark:text-white" />
            </label>
            <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400">End date
              <input v-model="leaveForm.end_date" type="date" required class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 dark:border-white/10 dark:bg-white/5 dark:text-white" />
            </label>
            <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400 sm:col-span-2">Reason
              <textarea v-model.trim="leaveForm.reason" required rows="3" class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 dark:border-white/10 dark:bg-white/5 dark:text-white"></textarea>
            </label>
            <button class="group relative overflow-hidden rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-amber-500/25 transition-all hover:shadow-lg sm:col-span-2">
              <span class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
              <span class="relative">Submit leave request</span>
            </button>
          </form>

          <div class="reveal mb-4 grid gap-2 sm:grid-cols-2 sm:gap-3">
            <article v-for="(balance, i) in leaveBalances" :key="balance.leave_type" class="group relative overflow-hidden rounded-xl border border-white/60 bg-white/70 p-3 backdrop-blur-xl transition-all hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/[0.04]">
              <div class="absolute -right-6 -top-6 h-14 w-14 rounded-full blur-xl transition-transform group-hover:scale-150"
                :class="i % 3 === 0 ? 'bg-emerald-400/30' : i % 3 === 1 ? 'bg-amber-400/30' : 'bg-cyan-400/30'"
              ></div>
              <p class="relative text-xs font-bold text-slate-700 dark:text-slate-200">{{ balance.leave_type }}</p>
              <p class="relative mt-1 text-[11px] text-slate-500 dark:text-slate-400">Available <strong class="text-slate-700 dark:text-slate-200">{{ balance.available_days }}</strong> / {{ balance.entitled_days }} days</p>
            </article>
          </div>

          <div class="space-y-2.5">
            <article v-for="leave in leaves" :key="leave.id" class="reveal rounded-2xl border border-white/60 bg-white/70 p-4 shadow-lg shadow-violet-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <strong class="text-sm">{{ leave.leave_type }}</strong>
                <span class="rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wider"
                  :class="leave.status === 'approved' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300' : leave.status === 'rejected' ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300'"
                >{{ leave.status }}</span>
              </div>
              <p class="mt-2 text-xs text-slate-500 dark:text-slate-400">{{ leave.start_date }} – {{ leave.end_date }} · {{ leave.requested_days }} days</p>
              <p class="mt-1.5 text-sm text-slate-700 dark:text-slate-200">{{ leave.reason }}</p>
              <p v-if="leave.admin_remarks" class="mt-2 rounded-lg bg-slate-100/60 p-2 text-xs text-slate-500 dark:bg-white/5 dark:text-slate-400">
                <strong>HR:</strong> {{ leave.admin_remarks }}
              </p>
              <button v-if="['pending','approved'].includes(leave.status)" class="mt-3 inline-flex items-center gap-1 text-xs font-bold text-rose-600 underline-offset-2 hover:underline dark:text-rose-400" @click="cancelLeave(leave.id)">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                Cancel request
              </button>
            </article>
            <p v-if="!leaves.length" class="rounded-2xl border border-dashed border-slate-300/70 p-8 text-center text-sm text-slate-500 dark:border-white/10">No leave requests yet.</p>
          </div>
        </template>

        <!-- ============ QUERIES ============ -->
        <template v-else-if="section === 'queries'">
          <form class="reveal mb-5 grid gap-3 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-lg shadow-cyan-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] sm:grid-cols-2 sm:p-5" @submit.prevent="createTicket">
            <div class="sm:col-span-2 flex items-center gap-2">
              <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-sky-500 text-white shadow-md shadow-cyan-500/25">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
              </span>
              <h2 class="text-base font-bold">Raise a query</h2>
            </div>
            <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400">Subject
              <input v-model.trim="ticketForm.subject" required maxlength="200" class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/10 dark:bg-white/5 dark:text-white" />
            </label>
            <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400">Category
              <select v-model="ticketForm.category" required class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/10 dark:bg-[#12111c] dark:text-white">
                <option>Attendance</option><option>Leave</option><option>Salary or Stipend</option><option>Technical Issues</option><option>Work Assignments</option><option>Internship</option><option>HR Policies</option><option>Other</option>
              </select>
            </label>
            <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400">Priority
              <select v-model="ticketForm.priority" class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/10 dark:bg-[#12111c] dark:text-white">
                <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option>
              </select>
            </label>
            <label class="flex items-center gap-2 self-end rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium dark:border-white/10 dark:bg-white/5">
              <input v-model="ticketForm.sensitive" type="checkbox" class="h-4 w-4 rounded accent-cyan-500" /> Sensitive HR concern
            </label>
            <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400 sm:col-span-2">Description
              <textarea v-model.trim="ticketForm.description" required rows="4" class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/10 dark:bg-white/5 dark:text-white"></textarea>
            </label>
            <button class="group relative overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 to-sky-600 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-cyan-500/25 transition-all hover:shadow-lg sm:col-span-2">
              <span class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
              <span class="relative">Submit query</span>
            </button>
          </form>

          <div class="space-y-2.5">
            <article v-for="ticket in tickets" :key="ticket.id" class="reveal rounded-2xl border border-white/60 bg-white/70 p-4 shadow-lg shadow-violet-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p class="text-[10px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">{{ ticket.ticket_ref }}</p>
                  <strong class="text-sm">{{ ticket.subject }}</strong>
                </div>
                <span class="rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wider"
                  :class="ticket.status === 'resolved' || ticket.status === 'closed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300' : 'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300'"
                >{{ ticket.status.replaceAll('_',' ') }}</span>
              </div>
              <div class="mt-3 space-y-2 border-l-2 border-cyan-300/60 pl-3 dark:border-cyan-400/30">
                <p v-for="(item, index) in ticket.messages" :key="index" class="text-xs text-slate-600 dark:text-slate-300">
                  <strong class="text-slate-800 dark:text-slate-100">{{ item.author }}:</strong> {{ item.message }}
                </p>
              </div>
              <form v-if="!['resolved','closed'].includes(ticket.status)" class="mt-3 flex gap-2" @submit.prevent="replyTicket(ticket.id)">
                <input v-model="replyText[ticket.id]" required aria-label="Reply" class="min-w-0 flex-1 rounded-lg border border-slate-200/70 bg-white/70 px-3 py-2 text-sm outline-none transition-all focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/10 dark:bg-white/5 dark:text-white" />
                <button class="rounded-lg bg-gradient-to-r from-cyan-500 to-sky-600 px-3 py-2 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-cyan-500/25 transition-all hover:shadow-lg">Reply</button>
              </form>
            </article>
            <p v-if="!tickets.length" class="rounded-2xl border border-dashed border-slate-300/70 p-8 text-center text-sm text-slate-500 dark:border-white/10">No employee queries yet.</p>
          </div>
        </template>

        <!-- ============ PROFILE ============ -->
        <template v-else-if="section === 'profile'">
          <div v-if="employee" class="max-w-3xl space-y-4">
            <section class="reveal rounded-2xl border border-white/60 bg-white/70 p-4 shadow-lg shadow-violet-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] sm:p-5">
              <div class="mb-4">
                <h2 class="text-base font-bold">Employment details</h2>
                <p class="mt-1 text-xs text-slate-600 dark:text-slate-300">These details are managed by HR. Contact HR if something needs to be corrected.</p>
              </div>
              <dl class="grid gap-3 sm:grid-cols-2">
                <div v-for="item in profileDetails" :key="item.label" class="rounded-xl border border-slate-200/60 bg-white/50 p-3 dark:border-white/5 dark:bg-white/[0.02]">
                  <dt class="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{{ item.label }}</dt>
                  <dd class="mt-1 break-words text-sm font-semibold text-slate-800 dark:text-slate-100">{{ item.value || '—' }}</dd>
                </div>
              </dl>
            </section>

            <form class="reveal grid gap-3 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-lg shadow-violet-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] sm:grid-cols-2 sm:p-5" @submit.prevent="saveProfile">
              <div class="sm:col-span-2">
                <h2 class="text-base font-bold">Personal contact details</h2>
                <p class="mt-1 text-xs text-slate-600 dark:text-slate-300">You can update these details. Other employment details are read-only.</p>
              </div>
              <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400">Personal email
                <input v-model.trim="profileForm.personal_email" type="email" class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 dark:border-white/10 dark:bg-white/5 dark:text-white" />
              </label>
              <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400">Phone
                <input v-model.trim="profileForm.phone" type="tel" class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 dark:border-white/10 dark:bg-white/5 dark:text-white" />
              </label>
              <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400 sm:col-span-2">Address
                <textarea v-model.trim="profileForm.address" rows="2" class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 dark:border-white/10 dark:bg-white/5 dark:text-white"></textarea>
              </label>
              <label class="text-[11px] font-bold text-slate-500 dark:text-slate-400 sm:col-span-2">Emergency contact
                <input v-model.trim="profileForm.emergency_contact" class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 dark:border-white/10 dark:bg-white/5 dark:text-white" />
              </label>
              <button class="group relative overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-violet-500/25 transition-all hover:shadow-lg sm:col-span-2">
                <span class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
                <span class="relative">Save contact details</span>
              </button>
            </form>
          </div>
        </template>

        <!-- ============ NOTIFICATIONS ============ -->
        <template v-else-if="section === 'notifications'">
          <div class="reveal mb-3 flex justify-end">
            <button class="inline-flex items-center gap-1.5 rounded-lg border border-violet-300/60 bg-white/70 px-3 py-1.5 text-xs font-bold text-violet-700 backdrop-blur-md transition-colors hover:bg-violet-50 dark:border-violet-400/30 dark:bg-white/5 dark:text-violet-300" @click="markAllRead">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
              Mark all as read
            </button>
          </div>
          <div class="space-y-2.5">
            <article v-for="notification in notifications" :key="notification.id" class="reveal flex items-start justify-between gap-3 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-lg shadow-violet-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
              <div class="min-w-0">
                <h2 class="text-sm font-bold">{{ notification.title }}</h2>
                <p class="mt-1 text-xs text-slate-600 dark:text-slate-300">{{ notification.message }}</p>
                <p class="mt-2 text-[10px] font-medium text-slate-500 dark:text-slate-400">{{ new Date(notification.created_at).toLocaleString() }}</p>
              </div>
              <button v-if="!notification.is_read" class="shrink-0 rounded-lg bg-violet-100/70 px-2 py-1 text-[10px] font-bold text-violet-700 transition-colors hover:bg-violet-200 dark:bg-violet-500/15 dark:text-violet-300" @click="markRead(notification.id)">Mark read</button>
            </article>
            <p v-if="!notifications.length" class="rounded-2xl border border-dashed border-slate-300/70 p-8 text-center text-sm text-slate-500 dark:border-white/10">You are all caught up.</p>
          </div>
        </template>

        <!-- ============ SETTINGS ============ -->
        <template v-else-if="section === 'settings'">
          <section class="reveal mb-4 flex max-w-xl items-center justify-between gap-4 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-lg shadow-violet-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] sm:p-5">
            <div>
              <h2 class="text-base font-bold">Appearance</h2>
              <p class="mt-1 text-xs text-slate-600 dark:text-slate-300">Choose a light or dark theme for the employee portal.</p>
            </div>
            <button
              type="button"
              role="switch"
              :aria-checked="darkMode"
              :aria-label="darkMode ? 'Switch to light mode' : 'Switch to dark mode'"
              class="relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 dark:focus:ring-offset-[#08070f]"
              :class="darkMode ? 'bg-violet-600' : 'bg-slate-300'"
              @click="toggleTheme"
            >
              <span class="sr-only">{{ darkMode ? 'Dark mode enabled' : 'Light mode enabled' }}</span>
              <span class="inline-flex h-6 w-6 transform items-center justify-center rounded-full bg-white text-slate-700 shadow transition-transform" :class="darkMode ? 'translate-x-7' : 'translate-x-1'">
                <svg v-if="darkMode" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"></path></svg>
                <svg v-else width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path></svg>
              </span>
            </button>
          </section>

          <form class="reveal max-w-xl space-y-3 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-lg shadow-violet-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] sm:p-5" @submit.prevent="changePassword">
            <div class="mb-2 flex items-center gap-2">
              <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white shadow-md shadow-violet-500/25">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              </span>
              <h2 class="text-base font-bold">Change password</h2>
            </div>
            <label class="block text-[11px] font-bold text-slate-500 dark:text-slate-400">Current password
              <input v-model="passwordForm.current_password" type="password" required autocomplete="current-password" class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 dark:border-white/10 dark:bg-white/5 dark:text-white" />
            </label>
            <label class="block text-[11px] font-bold text-slate-500 dark:text-slate-400">New password
              <input v-model="passwordForm.new_password" type="password" minlength="10" required autocomplete="new-password" class="mt-1 block w-full rounded-lg border border-slate-200/70 bg-white/70 p-2 text-sm font-medium outline-none transition-all focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 dark:border-white/10 dark:bg-white/5 dark:text-white" />
            </label>
            <button class="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-violet-500/25 transition-all hover:shadow-lg">
              <span class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
              <span class="relative">Update password</span>
            </button>
          </form>

          <section class="reveal mt-4 max-w-xl rounded-2xl border border-amber-300/60 bg-gradient-to-br from-amber-50/80 to-orange-50/60 p-4 shadow-lg shadow-amber-500/10 backdrop-blur-xl dark:border-amber-400/25 dark:from-amber-500/10 dark:to-orange-500/5 sm:p-5">
            <div class="mb-2 flex items-center gap-2">
              <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-md shadow-amber-500/25">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
              </span>
              <h2 class="text-base font-bold">Sign out all devices</h2>
            </div>
            <p class="text-xs text-slate-600 dark:text-slate-300">This invalidates every active employee session, including this one.</p>
            <button class="mt-3 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-black uppercase tracking-wider text-white shadow-md shadow-amber-500/25 transition-all hover:shadow-lg" @click="logoutAll">Sign out everywhere</button>
          </section>
        </template>
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../services/axios'

const route = useRoute()
const router = useRouter()
const navItems = [
  { path: '/employee/dashboard', label: 'Dashboard' },
  { path: '/employee/attendance', label: 'My Attendance' },
  { path: '/employee/leaves', label: 'My Leaves' },
  { path: '/employee/queries', label: 'My Queries' },
  { path: '/employee/notifications', label: 'Notifications' },
  { path: '/employee/profile', label: 'My Profile' },
  { path: '/employee/settings', label: 'Settings' },
]
const pageMap = {
  dashboard: ['Dashboard', 'Your attendance and work updates at a glance.'],
  attendance: ['My attendance', 'Your attendance history is private to your account.'],
  leaves: ['My leaves', 'Apply for leave and track your leave balance and requests.'],
  queries: ['My queries', 'Raise an HR request and follow its conversation.'],
  notifications: ['Notifications', 'Updates from HR and your employee account.'],
  profile: ['My profile', 'Update personal contact information.'],
  settings: ['Settings', 'Manage your employee account password.'],
}
const section = computed(() => route.path.split('/').pop() || 'dashboard')
const pageTitle = computed(() => pageMap[section.value]?.[0] || 'Employee portal')
const pageDescription = computed(() => pageMap[section.value]?.[1] || '')
const loading = ref(false)
const error = ref('')
const notice = ref('')
const darkMode = ref(false)
const dashboard = ref(null)
const employee = ref(null)
const attendance = ref([])
const leaves = ref([])
const leaveBalances = ref([])
const leaveTypes = ref([])
const tickets = ref([])
const notifications = ref([])
const announcements = ref([])
const attendanceMonth = ref(new Date().getMonth() + 1)
const attendanceYear = ref(new Date().getFullYear())
const leaveForm = reactive({ leave_type_id: '', start_date: '', end_date: '', half_day: false, reason: '' })
const ticketForm = reactive({ subject: '', category: 'Attendance', priority: 'medium', sensitive: false, description: '' })
const profileForm = reactive({ personal_email: '', phone: '', address: '', emergency_contact: '' })
const passwordForm = reactive({ current_password: '', new_password: '' })
const correctionForm = reactive({
  attendance_id: '',
  correction_type: 'missed_check_in',
  requested_check_in: '',
  requested_check_out: '',
  reason: '',
})
const replyText = reactive({})

const dashboardCards = computed(() => [
  { label: 'Present days this month', value: dashboard.value?.monthly_present_days ?? 0 },
  { label: 'Work time today', value: duration(dashboard.value?.working_minutes_today ?? 0) },
  { label: 'Absent days recorded', value: dashboard.value?.monthly_absent_days ?? 0 },
  { label: 'Approved leave requests', value: dashboard.value?.approved_leaves ?? 0 },
  { label: 'Pending leave requests', value: dashboard.value?.pending_leave_requests ?? 0 },
  { label: 'Open queries', value: dashboard.value?.open_queries ?? 0 },
  { label: 'Unread notifications', value: dashboard.value?.unread_notifications ?? 0 },
])

const profileDetails = computed(() => {
  const record = employee.value
  if (!record) return []
  return [
    { label: 'Full name', value: record.name },
    { label: 'Employee ID', value: record.employee_id },
    { label: 'Official email', value: record.email },
    { label: 'Employment type', value: record.employment_type?.replaceAll('_', ' ') },
    { label: 'Designation', value: record.designation },
    { label: 'Department', value: record.department },
    { label: 'Joining date', value: record.joining_date },
    { label: 'End date', value: record.end_date },
    { label: 'Reporting manager user ID', value: record.manager_id },
    { label: 'Work mode', value: record.work_mode },
    { label: 'Working hours per day', value: record.working_hours ? `${record.working_hours} hours` : null },
    {
      label: 'Monthly compensation',
      value: record.monthly_compensation == null
        ? null
        : `₹${Number(record.monthly_compensation).toLocaleString('en-IN')}`,
    },
    { label: 'Payment cycle', value: record.payment_cycle },
    { label: 'Account status', value: record.active ? 'Active' : 'Inactive' },
  ]
})

async function loadAttendance() {
  try {
    const { data } = await api.get('/api/employee/attendance/history', { params: { month: attendanceMonth.value, year: attendanceYear.value } })
    attendance.value = data.items
  } catch (requestError) {
    showError(requestError)
  }
}

async function downloadAttendance() {
  try {
    const response = await api.get('/api/employee/attendance/export', {
      params: { month: attendanceMonth.value, year: attendanceYear.value },
      responseType: 'blob',
    })
    const url = URL.createObjectURL(response.data)
    const link = document.createElement('a')
    link.href = url
    link.download = 'my-attendance.csv'
    link.click()
    URL.revokeObjectURL(url)
  } catch (requestError) {
    showError(requestError)
  }
}

async function requestCorrection() {
  const toUtc = value => value ? new Date(value).toISOString() : null
  try {
    await api.post('/api/employee/attendance/corrections', {
      attendance_id: Number(correctionForm.attendance_id),
      correction_type: correctionForm.correction_type,
      requested_check_in: toUtc(correctionForm.requested_check_in),
      requested_check_out: toUtc(correctionForm.requested_check_out),
      reason: correctionForm.reason,
    })
    Object.assign(correctionForm, {
      attendance_id: '', correction_type: 'missed_check_in',
      requested_check_in: '', requested_check_out: '', reason: '',
    })
    notice.value = 'Attendance correction request submitted.'
  } catch (requestError) {
    showError(requestError)
  }
}

async function load() {
  loading.value = true
  error.value = ''
  notice.value = ''
  try {
    if (section.value === 'dashboard') {
      const [dashboardResponse, announcementsResponse] = await Promise.all([
        api.get('/api/employee/dashboard'),
        api.get('/api/employee/announcements'),
      ])
      dashboard.value = dashboardResponse.data
      employee.value = dashboardResponse.data.employee
      announcements.value = announcementsResponse.data.items
    } else if (section.value === 'attendance') {
      await loadAttendance()
    } else if (section.value === 'leaves') {
      const [leaveResponse, balanceResponse, typeResponse] = await Promise.all([
        api.get('/api/employee/leaves'),
        api.get('/api/employee/leaves/balance'),
        api.get('/api/employee/leave-types'),
      ])
      leaves.value = leaveResponse.data.items
      leaveBalances.value = balanceResponse.data.items
      leaveTypes.value = typeResponse.data.items
    } else if (section.value === 'queries') {
      const { data } = await api.get('/api/employee/queries')
      tickets.value = data.items
    } else if (section.value === 'notifications') {
      const { data } = await api.get('/api/employee/notifications')
      notifications.value = data.items
    } else if (section.value === 'profile') {
      const { data } = await api.get('/api/employee/profile')
      employee.value = data.employee
      Object.assign(profileForm, {
        personal_email: data.employee.personal_email || '',
        phone: data.employee.phone || '',
        address: data.employee.address || '',
        emergency_contact: data.employee.emergency_contact || '',
      })
    } else if (section.value === 'settings') {
      const { data } = await api.get('/api/employee/profile')
      employee.value = data.employee
    }
  } catch (requestError) {
    showError(requestError)
  } finally {
    loading.value = false
  }
}

function showError(requestError) {
  error.value = requestError.response?.data?.error || 'Unable to load or save this information.'
}

async function markAttendance(action) {
  error.value = ''
  notice.value = ''
  try {
    await api.post(`/api/employee/attendance/${action}`)
    notice.value = action === 'check-in' ? 'Check-in recorded.' : 'Check-out recorded.'
    await load()
  } catch (requestError) {
    showError(requestError)
  }
}

async function applyLeave() {
  error.value = ''
  try {
    await api.post('/api/employee/leaves', { ...leaveForm })
    Object.assign(leaveForm, { leave_type_id: '', start_date: '', end_date: '', half_day: false, reason: '' })
    notice.value = 'Leave request submitted.'
    await load()
  } catch (requestError) {
    showError(requestError)
  }
}

async function cancelLeave(id) {
  if (!window.confirm('Cancel this leave request?')) return
  try {
    await api.post(`/api/employee/leaves/${id}/cancel`)
    notice.value = 'Leave request cancelled.'
    await load()
  } catch (requestError) {
    showError(requestError)
  }
}

async function createTicket() {
  error.value = ''
  try {
    const { data } = await api.post('/api/employee/queries', { ...ticketForm })
    Object.assign(ticketForm, { subject: '', category: 'Attendance', priority: 'medium', sensitive: false, description: '' })
    notice.value = `Query submitted: ${data.ticket_ref}`
    await load()
  } catch (requestError) {
    showError(requestError)
  }
}

async function replyTicket(id) {
  try {
    await api.post(`/api/employee/queries/${id}/reply`, { message: replyText[id] })
    replyText[id] = ''
    await load()
  } catch (requestError) {
    showError(requestError)
  }
}

async function saveProfile() {
  try {
    const { data } = await api.patch('/api/employee/profile', { ...profileForm })
    employee.value = data.employee
    notice.value = 'Profile updated.'
  } catch (requestError) {
    showError(requestError)
  }
}

async function markRead(id) {
  try {
    await api.patch(`/api/employee/notifications/${id}/read`)
    await load()
  } catch (requestError) {
    showError(requestError)
  }
}

async function markAllRead() {
  try {
    await api.post('/api/employee/notifications/read-all')
    await load()
  } catch (requestError) {
    showError(requestError)
  }
}

async function changePassword() {
  try {
    const { data } = await api.post('/api/employee/auth/change-password', { ...passwordForm })
    const storage = localStorage.getItem('token') ? localStorage : sessionStorage
    storage.setItem('token', data.token)
    Object.assign(passwordForm, { current_password: '', new_password: '' })
    notice.value = 'Password updated.'
  } catch (requestError) {
    showError(requestError)
  }
}

function displayTime(value) {
  return value ? new Date(value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }) : '—'
}

function duration(totalMinutes) {
  return `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`
}

async function logout() {
  try {
    await api.post('/api/employee/auth/logout')
  } catch (requestError) {
    console.error('Employee logout request failed:', requestError.response?.status || requestError.message)
  }
  clearEmployeeAuth()
  router.replace('/employee/login')
}

async function logoutAll() {
  try {
    await api.post('/api/employee/auth/logout-all')
    clearEmployeeAuth()
    router.replace('/employee/login')
  } catch (requestError) {
    showError(requestError)
  }
}

function clearEmployeeAuth() {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  sessionStorage.removeItem('token')
  sessionStorage.removeItem('user')
}

function applyTheme(isDark) {
  darkMode.value = isDark
  document.documentElement.classList.toggle('dark', isDark)
  document.body.classList.toggle('dark-mode', isDark)
}

function toggleTheme() {
  const isDark = !darkMode.value
  applyTheme(isDark)
  localStorage.setItem('darkMode', String(isDark))
  sessionStorage.setItem('darkMode', String(isDark))
  window.dispatchEvent(new CustomEvent('darkModeChange', { detail: { darkMode: isDark } }))
}

function handleThemeStorage(event) {
  if (event.key === 'darkMode' && event.newValue !== null) {
    applyTheme(event.newValue === 'true')
  }
}

function handleThemeEvent(event) {
  if (event.detail?.darkMode !== undefined) {
    applyTheme(event.detail.darkMode === true || event.detail.darkMode === 'true')
  }
}

watch(() => route.path, load)
onMounted(load)
onMounted(() => {
  const savedTheme = localStorage.getItem('darkMode') ?? sessionStorage.getItem('darkMode')
  const isDark = savedTheme === null
    ? document.documentElement.classList.contains('dark')
    : savedTheme === 'true'
  applyTheme(isDark)
  localStorage.setItem('darkMode', String(isDark))
  sessionStorage.setItem('darkMode', String(isDark))
  window.addEventListener('storage', handleThemeStorage)
  window.addEventListener('darkModeChange', handleThemeEvent)
})

let revealObserver
let revealTimer

onMounted(() => {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active')
        revealObserver.unobserve(entry.target)
      }
    })
  }, { threshold: 0.08 })
  revealTimer = window.setTimeout(() => {
    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element))
  }, 60)
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.clearTimeout(revealTimer)
    window.removeEventListener('storage', handleThemeStorage)
    window.removeEventListener('darkModeChange', handleThemeEvent)
  }
  revealObserver?.disconnect()
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

:global(body) {
  font-family: 'Outfit', 'Manrope', ui-sans-serif, system-ui, sans-serif;
}

.reveal {
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: opacity, transform;
  animation: revealFallback 0.01s 1.5s forwards;
}
.reveal.active { opacity: 1; transform: translateY(0); }
@keyframes revealFallback { to { opacity: 1; transform: none; } }

.drop-enter-active, .drop-leave-active { transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1); }
.drop-enter-from, .drop-leave-to { opacity: 0; transform: translateY(-8px) scale(0.98); }

.scrollbar-hide::-webkit-scrollbar { display: none; }
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }

select option {
  color: #0f172a;
  background-color: #ffffff;
}

:global(.dark) select option {
  color: #f1f5f9;
  background-color: #12111c;
}

@media (prefers-reduced-motion: reduce) {
  .reveal { opacity: 1; transform: none; transition: none; }
  * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
}
</style>