<template>
  <div class="relative min-h-screen bg-[#0a0a0f] text-slate-100 selection:bg-amber-500/30">

    <!-- Ambient royal glow -->
    <div class="pointer-events-none fixed inset-0 overflow-hidden">
      <div class="absolute -top-40 -left-32 h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-[140px]"></div>
      <div class="absolute top-1/3 -right-40 h-[440px] w-[440px] rounded-full bg-purple-600/10 blur-[130px]"></div>
      <div class="absolute -bottom-40 left-1/3 h-[400px] w-[400px] rounded-full bg-teal-500/8 blur-[130px]"></div>
    </div>

    <main class="relative z-10 mx-auto max-w-7xl px-3 py-5 sm:px-6 sm:py-8">

      <!-- ============ HEADER ============ -->
      <div class="mb-5 flex flex-wrap items-start justify-between gap-3 sm:mb-6 sm:gap-4">
        <div>
          <p class="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300 backdrop-blur-sm">
            <span class="h-1 w-1 rounded-full bg-amber-400 animate-pulse"></span>
            Human Resources
          </p>
          <h1 class="mt-2 bg-gradient-to-r from-white via-amber-100 to-amber-300 bg-clip-text text-2xl font-black tracking-tight text-transparent sm:text-3xl">{{ title }}</h1>
        </div>
        <div class="flex flex-wrap gap-2">
          <router-link
            v-if="canAccessAdminDashboard"
            to="/admin/dashboard"
            class="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-[11px] font-black uppercase tracking-wider text-slate-200 transition-colors hover:border-amber-400/40 hover:bg-amber-500/10 hover:text-amber-200"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 10.5 12 3l9 7.5"></path><path d="M5 9v12h14V9M9 21v-7h6v7"></path></svg>
            <span>Admin dashboard</span>
          </router-link>
          <router-link
            to="/admin/hr/employees/create"
            class="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-[11px] font-black uppercase tracking-wider text-black shadow-lg shadow-amber-500/30 transition-all hover:shadow-xl hover:shadow-amber-500/40"
          >
            <span class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
            <svg class="relative" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span class="relative">Add employee</span>
          </router-link>
        </div>
      </div>

      <!-- ============ NAV PILLS ============ -->
      <nav class="mb-5 w-full min-w-0">
        <div class="flex flex-wrap gap-1.5">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="max-w-full whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-300"
            :class="route.path === item.path
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-black shadow-md shadow-amber-500/30'
              : 'border border-white/10 bg-white/5 text-slate-300 backdrop-blur-md hover:border-amber-400/40 hover:text-amber-300'"
          >{{ item.label }}</router-link>
        </div>
      </nav>

      <!-- ============ ALERTS ============ -->
      <Transition name="drop">
        <div v-if="error" role="alert" class="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200 backdrop-blur-md">
          <svg class="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v4M12 16h.01"></path></svg>
          <span class="flex-1 font-medium">{{ error }}</span>
        </div>
      </Transition>
      <Transition name="drop">
        <div v-if="notice" role="status" class="mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200 backdrop-blur-md">
          <svg class="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span class="flex-1 font-medium">{{ notice }}</span>
        </div>
      </Transition>

      <!-- ============ LOADING ============ -->
      <div v-if="loading" class="flex items-center gap-3 rounded-2xl border border-amber-400/20 bg-white/[0.03] p-6 text-sm text-amber-200 backdrop-blur-xl">
        <span class="relative flex h-5 w-5">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-60"></span>
          <span class="relative inline-flex h-5 w-5 animate-spin rounded-full border-2 border-amber-400/30 border-t-amber-400"></span>
        </span>
        <span class="font-semibold">Loading HR information...</span>
      </div>

      <!-- ============ DASHBOARD ============ -->
      <template v-else-if="section === 'dashboard'">
        <section class="grid grid-cols-2 gap-2.5 sm:grid-cols-2 sm:gap-3 xl:grid-cols-4">
          <article
            v-for="(card, i) in dashboardCards"
            :key="card.label"
            class="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-3.5 backdrop-blur-md transition-all duration-500 hover:border-amber-400/40 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)] sm:p-5"
          >
            <div class="absolute -right-6 -top-6 h-16 w-16 rounded-full blur-2xl transition-all duration-500 group-hover:scale-150"
              :class="['bg-amber-400/20','bg-purple-400/20','bg-teal-400/20','bg-rose-400/20'][i % 4]"
            ></div>
            <p class="relative text-[10px] font-bold uppercase tracking-widest text-slate-400">{{ card.label }}</p>
            <p class="relative mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">{{ card.value }}</p>
          </article>
        </section>

        <p class="mt-4 text-xs text-slate-500">Statistics are calculated from employee, attendance, leave, correction, and helpdesk records.</p>

        <!-- Announcement form -->
        <form class="mt-5 grid gap-3 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-4 backdrop-blur-md sm:grid-cols-2 sm:p-5" @submit.prevent="publishAnnouncement">
          <div class="sm:col-span-2 flex items-center gap-2">
            <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 text-black shadow-md shadow-amber-500/30">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 11l18-5v12L3 14v-3z"></path><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"></path></svg>
            </span>
            <h2 class="text-base font-bold text-white">Publish company announcement</h2>
          </div>
          <label class="text-[11px] font-bold text-slate-400">Title
            <input v-model.trim="announcementForm.title" required class="field" />
          </label>
          <label class="text-[11px] font-bold text-slate-400 sm:col-span-2">Message
            <textarea v-model.trim="announcementForm.message" required rows="3" class="field"></textarea>
          </label>
          <button class="group relative overflow-hidden rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-[11px] font-black uppercase tracking-wider text-black shadow-lg shadow-amber-500/25 transition-all hover:shadow-xl sm:col-span-2">
            <span class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
            <span class="relative">Publish announcement</span>
          </button>
        </form>
      </template>

      <!-- ============ CREATE EMPLOYEE ============ -->
      <form v-else-if="section === 'create'" class="grid gap-3 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-4 backdrop-blur-md sm:grid-cols-2 sm:gap-4 sm:p-5" @submit.prevent="createEmployee">
        <label class="text-[11px] font-bold text-slate-400">Full name<input v-model.trim="form.full_name" required class="field" /></label>
        <label class="text-[11px] font-bold text-slate-400">Official email<input v-model.trim="form.official_email" type="email" required class="field" /></label>
        <label class="text-[11px] font-bold text-slate-400">Designation<input v-model.trim="form.designation" required class="field" /></label>
        <label class="text-[11px] font-bold text-slate-400">Department<input v-model.trim="form.department" class="field" placeholder="e.g. Human Resources" /></label>
        <label class="text-[11px] font-bold text-slate-400">Employment type
          <select v-model="form.employment_type" class="field">
            <option value="full_time">Full-time Employee</option>
            <option value="part_time">Part-time Employee</option>
            <option value="intern">Intern</option>
            <option value="contract">Contract Employee</option>
            <option value="freelancer">Freelancer</option>
          </select>
        </label>
        <label class="text-[11px] font-bold text-slate-400">Joining date<input v-model="form.joining_date" type="date" required class="field" /></label>
        <label class="text-[11px] font-bold text-slate-400">End date<input v-model="form.end_date" type="date" class="field" /></label>
        <label class="text-[11px] font-bold text-slate-400">Reporting manager ID<input v-model="form.manager_id" inputmode="numeric" class="field" placeholder="Optional user ID" /></label>
        <label class="text-[11px] font-bold text-slate-400">Personal email<input v-model.trim="form.personal_email" type="email" class="field" /></label>
        <label class="text-[11px] font-bold text-slate-400">Phone<input v-model.trim="form.phone" type="tel" class="field" /></label>
        <label class="text-[11px] font-bold text-slate-400">Work mode
          <select v-model="form.work_mode" class="field">
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="onsite">On-site</option>
          </select>
        </label>
        <label class="text-[11px] font-bold text-slate-400">Hours per day<input v-model.number="form.working_hours" type="number" min="0.5" max="24" step="0.5" class="field" /></label>
        <label class="text-[11px] font-bold text-slate-400">Monthly salary or stipend<input v-model="form.monthly_compensation" type="number" min="0" step="0.01" class="field" /></label>
        <label class="text-[11px] font-bold text-slate-400">Payment cycle<input v-model.trim="form.payment_cycle" class="field" placeholder="Monthly" /></label>
        <label class="text-[11px] font-bold text-slate-400 sm:col-span-2">Address<textarea v-model.trim="form.address" rows="2" class="field"></textarea></label>
        <label class="text-[11px] font-bold text-slate-400 sm:col-span-2">Emergency contact<input v-model.trim="form.emergency_contact" class="field" /></label>
        <div class="sm:col-span-2 flex items-start gap-2 rounded-xl border border-amber-400/20 bg-amber-500/5 p-3 text-xs text-amber-200/90">
          <svg class="mt-0.5 h-4 w-4 shrink-0 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v4M12 16h.01"></path></svg>
          <p>Employee ID is automatically assigned as EMPY followed by four random digits. The employee receives a one-time account activation link; no password is emailed.</p>
        </div>
        <button :disabled="saving" class="group relative overflow-hidden rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-3 text-[11px] font-black uppercase tracking-wider text-black shadow-lg shadow-amber-500/25 transition-all hover:shadow-xl disabled:opacity-50 sm:col-span-2">
          <span class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
          <span class="relative">{{ saving ? 'Creating...' : 'Create employee account' }}</span>
        </button>
      </form>

      <!-- ============ EMPLOYEE DETAIL ============ -->
      <section v-else-if="route.params.id && employeeDetail" class="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-4 backdrop-blur-md sm:p-5">
        <div class="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 class="text-lg font-black text-white sm:text-xl">{{ employeeDetail.name }}</h2>
            <p class="mt-1 inline-block rounded-md bg-amber-500/15 px-2 py-0.5 font-mono text-xs font-bold text-amber-300">{{ employeeDetail.employee_id }}</p>
          </div>
          <button type="button" class="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-slate-200 backdrop-blur-md transition-colors hover:border-amber-400/40 hover:text-amber-300" @click="toggleEmployee(employeeDetail)">
            {{ employeeDetail.active ? 'Deactivate account' : 'Activate account' }}
          </button>
        </div>
        <form class="grid gap-3 sm:grid-cols-2 sm:gap-4" @submit.prevent="saveEmployee">
          <label class="text-[11px] font-bold text-slate-400">Official email<input v-model.trim="employeeEdit.official_email" type="email" required class="field" /></label>
          <label class="text-[11px] font-bold text-slate-400">Personal email<input v-model.trim="employeeEdit.personal_email" type="email" class="field" /></label>
          <label class="text-[11px] font-bold text-slate-400">Phone<input v-model.trim="employeeEdit.phone" type="tel" class="field" /></label>
          <label class="text-[11px] font-bold text-slate-400">Designation<input v-model.trim="employeeEdit.designation" required class="field" /></label>
          <label class="text-[11px] font-bold text-slate-400">Department<input v-model.trim="employeeEdit.department" class="field" /></label>
          <label class="text-[11px] font-bold text-slate-400">Employment type
            <select v-model="employeeEdit.employment_type" class="field">
              <option value="full_time">Full-time Employee</option>
              <option value="part_time">Part-time Employee</option>
              <option value="intern">Intern</option>
              <option value="contract">Contract Employee</option>
              <option value="freelancer">Freelancer</option>
            </select>
          </label>
          <label class="text-[11px] font-bold text-slate-400">Joining date<input v-model="employeeEdit.joining_date" required type="date" class="field" /></label>
          <label class="text-[11px] font-bold text-slate-400">End date<input v-model="employeeEdit.end_date" type="date" class="field" /></label>
          <label class="text-[11px] font-bold text-slate-400">Reporting manager user ID<input v-model="employeeEdit.manager_id" type="number" min="1" step="1" class="field" placeholder="Optional" /></label>
          <label class="text-[11px] font-bold text-slate-400">Work mode
            <select v-model="employeeEdit.work_mode" class="field">
              <option value="remote">Remote</option>
              <option value="hybrid">Hybrid</option>
              <option value="onsite">On-site</option>
            </select>
          </label>
          <label class="text-[11px] font-bold text-slate-400">Hours per day<input v-model.number="employeeEdit.working_hours" type="number" min="0.5" max="24" step="0.5" required class="field" /></label>
          <label class="text-[11px] font-bold text-slate-400">Monthly compensation<input v-model="employeeEdit.monthly_compensation" type="number" min="0" step="0.01" class="field" /></label>
          <label class="text-[11px] font-bold text-slate-400">Payment cycle<input v-model.trim="employeeEdit.payment_cycle" class="field" /></label>
          <label class="text-[11px] font-bold text-slate-400 sm:col-span-2">Address<textarea v-model.trim="employeeEdit.address" rows="2" class="field"></textarea></label>
          <label class="text-[11px] font-bold text-slate-400 sm:col-span-2">Emergency contact<input v-model.trim="employeeEdit.emergency_contact" class="field" /></label>
          <button :disabled="saving" class="group relative overflow-hidden rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-3 text-[11px] font-black uppercase tracking-wider text-black shadow-lg shadow-amber-500/25 transition-all hover:shadow-xl disabled:opacity-50 sm:col-span-2">
            <span class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
            <span class="relative">{{ saving ? 'Saving...' : 'Save employee details' }}</span>
          </button>
        </form>
      </section>

      <!-- ============ EMPLOYEES LIST ============ -->
      <template v-else-if="section === 'employees'">
        <div class="mb-4 flex flex-wrap gap-2">
          <input v-model.trim="search" class="field max-w-md flex-1" placeholder="Search name, email or employee ID" @keyup.enter="load" />
          <button class="rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-[11px] font-black uppercase tracking-wider text-black shadow-md shadow-amber-500/25 transition-all hover:shadow-lg" @click="load">Search</button>
        </div>

        <!-- Mobile card list -->
        <div class="space-y-2.5 sm:hidden">
          <article v-for="employee in employees" :key="`m-${employee.id}`" class="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-3.5 backdrop-blur-md">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <router-link :to="`/admin/hr/employees/${employee.id}`" class="truncate text-sm font-black text-amber-300 hover:underline">{{ employee.name }}</router-link>
                <p class="mt-0.5 truncate text-[11px] text-slate-400">{{ employee.email }}</p>
              </div>
              <span class="shrink-0 rounded-md px-2 py-0.5 text-[9px] font-black uppercase tracking-wider"
                :class="employee.active ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'"
              >{{ employee.active ? 'Active' : 'Inactive' }}</span>
            </div>
            <div class="mt-2.5 flex flex-wrap gap-1.5">
              <span class="rounded-md bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-300">{{ employee.employee_id }}</span>
              <span class="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] font-bold text-slate-300">{{ employee.department || '—' }}</span>
              <span class="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] font-bold capitalize text-slate-300">{{ employee.employment_type.replaceAll('_',' ') }}</span>
            </div>
            <p class="mt-2 text-[11px] text-slate-400">{{ employee.designation }}</p>
            <button class="mt-2.5 w-full rounded-lg border border-white/10 bg-white/5 py-1.5 text-[10px] font-black uppercase tracking-wider text-slate-200 transition-colors hover:border-amber-400/40 hover:text-amber-300" @click="toggleEmployee(employee)">
              {{ employee.active ? 'Deactivate' : 'Activate' }}
            </button>
          </article>
          <p v-if="!employees.length" class="rounded-2xl border border-dashed border-white/15 p-8 text-center text-sm text-slate-500">No employees found.</p>
        </div>

        <!-- Desktop table -->
        <div class="hidden overflow-x-auto rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] backdrop-blur-md sm:block">
          <table class="w-full text-left text-sm">
            <thead class="bg-amber-500/5 text-[10px] uppercase tracking-wider text-slate-400">
              <tr><th class="p-3 font-bold">Employee</th><th class="p-3 font-bold">Employee ID</th><th class="p-3 font-bold">Department / designation</th><th class="p-3 font-bold">Type</th><th class="p-3 font-bold">Status</th><th class="p-3 font-bold">Account</th></tr>
            </thead>
            <tbody class="divide-y divide-white/5">
              <tr v-for="employee in employees" :key="employee.id" class="transition-colors hover:bg-white/[0.03]">
                <td class="p-3">
                  <router-link :to="`/admin/hr/employees/${employee.id}`" class="font-bold text-amber-300 hover:underline">{{ employee.name }}</router-link>
                  <span class="block text-xs text-slate-400">{{ employee.email }}</span>
                </td>
                <td class="p-3"><span class="rounded-md bg-amber-500/10 px-1.5 py-0.5 font-mono text-xs font-bold text-amber-300">{{ employee.employee_id }}</span></td>
                <td class="p-3 text-slate-300">{{ employee.department || '—' }}<span class="block text-xs text-slate-500">{{ employee.designation }}</span></td>
                <td class="p-3"><span class="rounded-md bg-white/5 px-1.5 py-0.5 text-xs font-bold capitalize text-slate-300">{{ employee.employment_type.replaceAll('_',' ') }}</span></td>
                <td class="p-3">
                  <span class="rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wider"
                    :class="employee.active ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'"
                  >{{ employee.active ? 'Active' : 'Inactive' }}</span>
                </td>
                <td class="p-3"><button class="text-xs font-bold text-amber-400 hover:underline" @click="toggleEmployee(employee)">{{ employee.active ? 'Deactivate' : 'Activate' }}</button></td>
              </tr>
              <tr v-if="!employees.length"><td colspan="6" class="p-8 text-center text-slate-500">No employees found.</td></tr>
            </tbody>
          </table>
        </div>
      </template>

      <!-- ============ LEAVES ============ -->
      <template v-else-if="section === 'leaves'">
        <div class="space-y-2.5">
          <article v-for="leave in leaves" :key="leave.id" class="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-4 backdrop-blur-md">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="text-sm font-black text-white">{{ leave.employee }}</p>
                <p class="mt-0.5 text-[11px] text-slate-400">{{ leave.employee_id }}</p>
              </div>
              <span class="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wider"
                :class="leave.status === 'approved' ? 'bg-emerald-500/15 text-emerald-300' : leave.status === 'rejected' ? 'bg-rose-500/15 text-rose-300' : 'bg-amber-500/15 text-amber-300'"
              >{{ leave.status }}</span>
            </div>
            <div class="mt-2.5 flex flex-wrap gap-1.5">
              <span class="rounded-md bg-purple-500/15 px-1.5 py-0.5 text-[10px] font-bold text-purple-300">{{ leave.leave_type }}</span>
              <span class="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] font-bold text-slate-300">{{ leave.start_date }} → {{ leave.end_date }}</span>
              <span class="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] font-bold text-slate-300">{{ leave.requested_days }} days</span>
            </div>
            <p class="mt-2 text-xs text-slate-300">{{ leave.reason }}</p>
            <div v-if="leave.status === 'pending'" class="mt-3 flex flex-wrap items-stretch gap-2">
              <input v-model="leaveRemarks[leave.id]" class="field min-w-0 flex-1" placeholder="Optional HR remark" />
              <button class="rounded-lg bg-emerald-500/20 px-3 py-2 text-[11px] font-black uppercase tracking-wider text-emerald-300 transition-colors hover:bg-emerald-500/30" @click="reviewLeave(leave.id,'approved')">Approve</button>
              <button class="rounded-lg bg-rose-500/20 px-3 py-2 text-[11px] font-black uppercase tracking-wider text-rose-300 transition-colors hover:bg-rose-500/30" @click="reviewLeave(leave.id,'rejected')">Reject</button>
            </div>
          </article>
          <p v-if="!leaves.length" class="rounded-2xl border border-dashed border-white/15 p-8 text-center text-sm text-slate-500">No leave requests.</p>
        </div>
      </template>

      <!-- ============ QUERIES ============ -->
      <template v-else-if="section === 'queries'">
        <div class="space-y-2.5">
          <article v-for="ticket in tickets" :key="ticket.id" class="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-4 backdrop-blur-md">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="text-[10px] font-black uppercase tracking-widest text-amber-400">{{ ticket.ticket_ref }}</p>
                <p class="mt-0.5 text-sm font-black text-white">{{ ticket.subject }}</p>
              </div>
              <span class="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wider"
                :class="ticket.status === 'resolved' || ticket.status === 'closed' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-violet-500/15 text-violet-300'"
              >{{ ticket.status.replaceAll('_',' ') }}</span>
            </div>
            <div class="mt-2 flex flex-wrap gap-1.5">
              <span class="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] font-bold text-slate-300">{{ ticket.employee }} · {{ ticket.employee_id }}</span>
              <span class="rounded-md bg-cyan-500/15 px-1.5 py-0.5 text-[10px] font-bold text-cyan-300">{{ ticket.category }}</span>
              <span class="rounded-md px-1.5 py-0.5 text-[10px] font-bold"
                :class="ticket.priority === 'urgent' ? 'bg-rose-500/15 text-rose-300' : ticket.priority === 'high' ? 'bg-orange-500/15 text-orange-300' : 'bg-white/5 text-slate-300'"
              >{{ ticket.priority }}</span>
            </div>
            <p v-if="ticket.sensitive" class="mt-2 inline-block rounded-md bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-300">⚠ Sensitive HR concern</p>
            <div class="mt-3 space-y-2 border-l-2 border-amber-400/30 pl-3">
              <p v-for="(message, index) in ticket.messages" :key="index" class="text-xs text-slate-300">
                <strong class="text-white">{{ message.author }}:</strong> {{ message.message }}
              </p>
            </div>
            <form class="mt-3 grid gap-2 sm:grid-cols-[1fr_auto_auto]" @submit.prevent="replyTicket(ticket)">
              <input v-model="ticketReplies[ticket.id]" required class="field min-w-0" placeholder="Reply to employee" />
              <select v-model="ticketStatuses[ticket.id]" class="field sm:w-auto">
                <option value="">Awaiting response</option>
                <option value="in_progress">In progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
              <button class="rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-2 text-[11px] font-black uppercase tracking-wider text-black shadow-md shadow-amber-500/25">Send reply</button>
            </form>
          </article>
          <p v-if="!tickets.length" class="rounded-2xl border border-dashed border-white/15 p-8 text-center text-sm text-slate-500">No employee queries.</p>
        </div>
      </template>

      <!-- ============ HOLIDAYS ============ -->
      <template v-else-if="section === 'holidays'">
        <form class="mb-4 grid gap-3 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-4 backdrop-blur-md sm:grid-cols-[1fr_2fr_auto]" @submit.prevent="addHoliday">
          <label class="text-[11px] font-bold text-slate-400">Date<input v-model="holidayForm.date" required type="date" class="field" /></label>
          <label class="text-[11px] font-bold text-slate-400">Holiday name<input v-model.trim="holidayForm.name" required class="field" /></label>
          <button class="self-end rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-[11px] font-black uppercase tracking-wider text-black shadow-md shadow-amber-500/25">Add holiday</button>
        </form>
        <ul class="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] backdrop-blur-md">
          <li v-for="holiday in holidays" :key="holiday.id" class="flex items-center justify-between border-b border-white/5 p-3 text-sm last:border-0">
            <span class="font-bold text-white">{{ holiday.name }}</span>
            <time class="rounded-md bg-amber-500/10 px-2 py-0.5 text-xs font-bold text-amber-300">{{ formatIndianDate(holiday.date) }}</time>
          </li>
          <li v-if="!holidays.length" class="p-8 text-center text-sm text-slate-500">No holidays configured.</li>
        </ul>
      </template>

      <!-- ============ SETTINGS ============ -->
      <template v-else-if="section === 'settings'">
        <form class="mb-4 grid gap-3 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-4 backdrop-blur-md sm:grid-cols-[1fr_auto]" @submit.prevent="createLeaveType">
          <label class="text-[11px] font-bold text-slate-400">New leave type<input v-model.trim="newLeaveType" required class="field" /></label>
          <button class="self-end rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-[11px] font-black uppercase tracking-wider text-black shadow-md shadow-amber-500/25">Add leave type</button>
        </form>
        <div class="mb-4 grid gap-3 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-4 backdrop-blur-md sm:grid-cols-4">
          <label class="text-[11px] font-bold text-slate-400">Employee
            <select v-model="balanceForm.user_id" class="field">
              <option value="">Choose employee</option>
              <option v-for="employee in employees" :key="employee.id" :value="employee.id">{{ employee.employee_id }} · {{ employee.name }}</option>
            </select>
          </label>
          <label class="text-[11px] font-bold text-slate-400">Leave type
            <select v-model="balanceForm.leave_type_id" class="field">
              <option value="">Choose type</option>
              <option v-for="type in leaveTypes" :key="type.id" :value="type.id">{{ type.name }}</option>
            </select>
          </label>
          <label class="text-[11px] font-bold text-slate-400">Entitlement<input v-model="balanceForm.entitled_days" type="number" min="0" step="0.5" class="field" /></label>
          <button class="self-end rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-[11px] font-black uppercase tracking-wider text-black shadow-md shadow-amber-500/25" @click.prevent="saveBalance">Set balance</button>
        </div>
        <ul class="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] backdrop-blur-md">
          <li v-for="type in leaveTypes" :key="type.id" class="flex items-center justify-between border-b border-white/5 p-3 text-sm last:border-0">
            <span class="font-bold text-white">{{ type.name }}</span>
            <span class="rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wider"
              :class="type.active ? 'bg-emerald-500/15 text-emerald-300' : 'bg-slate-500/15 text-slate-400'"
            >{{ type.active ? 'Active' : 'Inactive' }}</span>
          </li>
        </ul>
      </template>

      <!-- ============ ATTENDANCE ============ -->
      <template v-else-if="section === 'attendance'">
        <!-- Mobile cards -->
        <div class="space-y-2.5 sm:hidden">
          <article v-for="row in attendance" :key="`m-att-${row.id}`" class="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-3.5 backdrop-blur-md">
            <div class="flex items-center justify-between gap-2">
              <div class="min-w-0">
                <p class="truncate text-sm font-black text-white">{{ row.employee }}</p>
                <p class="mt-0.5 text-[10px] font-bold text-amber-300">{{ row.employee_id }}</p>
              </div>
              <span class="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] font-bold text-slate-300">{{ formatIndianDate(row.date) }}</span>
            </div>
            <div class="mt-2.5 grid grid-cols-2 gap-1.5 text-[11px]">
              <div class="rounded-md bg-emerald-500/10 px-2 py-1"><span class="block text-[9px] font-bold uppercase tracking-wider text-emerald-400/70">Check-in</span><span class="font-bold text-emerald-200">{{ row.check_in ? formatIndianTime(row.check_in) : '—' }}</span></div>
              <div class="rounded-md bg-orange-500/10 px-2 py-1"><span class="block text-[9px] font-bold uppercase tracking-wider text-orange-400/70">Check-out</span><span class="font-bold text-orange-200">{{ row.check_out ? formatIndianTime(row.check_out) : '—' }}</span></div>
            </div>
            <div class="mt-2 flex items-center justify-between">
              <span class="text-[10px] font-bold text-slate-400">Duration: <span class="text-amber-300">{{ formatDuration(row.total_minutes) }}</span></span>
              <span class="rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-wider"
                :class="row.status === 'present' ? 'bg-emerald-500/15 text-emerald-300' : row.status === 'absent' ? 'bg-rose-500/15 text-rose-300' : 'bg-white/5 text-slate-300'"
              >{{ row.status }}</span>
            </div>
          </article>
          <p v-if="!attendance.length" class="rounded-2xl border border-dashed border-white/15 p-8 text-center text-sm text-slate-500">No attendance records.</p>
        </div>

        <!-- Desktop table -->
        <div class="hidden overflow-x-auto rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] backdrop-blur-md sm:block">
          <table class="w-full text-left text-sm">
            <thead class="bg-amber-500/5 text-[10px] uppercase tracking-wider text-slate-400">
              <tr><th class="p-3 font-bold">Employee</th><th class="p-3 font-bold">Date</th><th class="p-3 font-bold">Check-in</th><th class="p-3 font-bold">Check-out</th><th class="p-3 font-bold">Duration</th><th class="p-3 font-bold">Status</th></tr>
            </thead>
            <tbody class="divide-y divide-white/5">
              <tr v-for="row in attendance" :key="row.id" class="transition-colors hover:bg-white/[0.03]">
                <td class="p-3"><p class="font-bold text-white">{{ row.employee }}</p><p class="text-[10px] font-bold text-amber-300">{{ row.employee_id }}</p></td>
                <td class="p-3 text-slate-300">{{ formatIndianDate(row.date) }}</td>
                <td class="p-3 font-bold text-emerald-300">{{ row.check_in ? formatIndianTime(row.check_in) : '—' }}</td>
                <td class="p-3 font-bold text-orange-300">{{ row.check_out ? formatIndianTime(row.check_out) : '—' }}</td>
                <td class="p-3 text-slate-300">{{ formatDuration(row.total_minutes) }}</td>
                <td class="p-3">
                  <span class="rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wider"
                    :class="row.status === 'present' ? 'bg-emerald-500/15 text-emerald-300' : row.status === 'absent' ? 'bg-rose-500/15 text-rose-300' : 'bg-white/5 text-slate-300'"
                  >{{ row.status }}</span>
                </td>
              </tr>
              <tr v-if="!attendance.length"><td colspan="6" class="p-8 text-center text-slate-500">No attendance records.</td></tr>
            </tbody>
          </table>
        </div>
      </template>

      <!-- ============ CORRECTIONS ============ -->
      <template v-else-if="section === 'attendance-corrections'">
        <div class="space-y-2.5">
          <article v-for="item in corrections" :key="item.id" class="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-4 backdrop-blur-md">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="text-sm font-black text-white">{{ item.employee }}</p>
                <p class="mt-0.5 text-[10px] font-bold text-amber-300">{{ item.employee_id }}</p>
              </div>
              <span class="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wider"
                :class="item.status === 'approved' ? 'bg-emerald-500/15 text-emerald-300' : item.status === 'rejected' ? 'bg-rose-500/15 text-rose-300' : 'bg-amber-500/15 text-amber-300'"
              >{{ item.status }}</span>
            </div>
            <div class="mt-2 flex flex-wrap gap-1.5">
              <span class="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] font-bold text-slate-300">{{ formatIndianDate(item.attendance_date) }}</span>
              <span class="rounded-md bg-cyan-500/15 px-1.5 py-0.5 text-[10px] font-bold text-cyan-300">{{ item.correction_type.replaceAll('_', ' ') }}</span>
            </div>
            <p class="mt-2 text-xs text-slate-300">{{ item.reason }}</p>
            <div v-if="item.status === 'pending'" class="mt-3 flex gap-2">
              <button class="flex-1 rounded-lg bg-emerald-500/20 px-3 py-2 text-[11px] font-black uppercase tracking-wider text-emerald-300 transition-colors hover:bg-emerald-500/30" @click="reviewCorrection(item.id,'approved')">Approve</button>
              <button class="flex-1 rounded-lg bg-rose-500/20 px-3 py-2 text-[11px] font-black uppercase tracking-wider text-rose-300 transition-colors hover:bg-rose-500/30" @click="reviewCorrection(item.id,'rejected')">Reject</button>
            </div>
          </article>
          <p v-if="!corrections.length" class="rounded-2xl border border-dashed border-white/15 p-8 text-center text-sm text-slate-500">No correction requests.</p>
        </div>
      </template>

      <!-- ============ REPORTS ============ -->
      <template v-else-if="section === 'reports'">
        <section class="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-5 backdrop-blur-md">
          <div class="mb-3 flex items-center gap-2">
            <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 text-black shadow-md shadow-amber-500/30">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            </span>
            <h2 class="text-base font-bold text-white">Attendance report</h2>
          </div>
          <p class="text-xs text-slate-400">Export up to 10,000 authorized attendance rows as a CSV file.</p>
          <button class="group relative mt-4 inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-[11px] font-black uppercase tracking-wider text-black shadow-lg shadow-amber-500/25 transition-all hover:shadow-xl" @click="downloadReport">
            <span class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
            <svg class="relative" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            <span class="relative">Download attendance CSV</span>
          </button>
        </section>
      </template>

      <!-- ============ AUDIT LOGS ============ -->
      <template v-else-if="section === 'audit-logs'">
        <!-- Mobile cards -->
        <div class="space-y-2.5 sm:hidden">
          <article v-for="entry in auditLogs" :key="`m-${entry.id}`" class="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-3.5 backdrop-blur-md">
            <div class="flex items-start justify-between gap-2">
              <span class="rounded-md bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">{{ entry.action }}</span>
              <span class="text-[10px] font-medium text-slate-400">{{ formatIndianDateTime(entry.created_at) }}</span>
            </div>
            <p class="mt-2 text-xs text-slate-300"><strong class="text-white">Actor:</strong> {{ entry.actor_role || 'Unknown' }}</p>
            <p class="mt-1 text-xs text-slate-400"><strong class="text-white">Target:</strong> {{ entry.target_type }} · {{ entry.target_id }}</p>
          </article>
          <p v-if="!auditLogs.length" class="rounded-2xl border border-dashed border-white/15 p-8 text-center text-sm text-slate-500">No HR audit events recorded.</p>
        </div>

        <!-- Desktop table -->
        <div class="hidden overflow-x-auto rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] backdrop-blur-md sm:block">
          <table class="w-full text-left text-sm">
            <thead class="bg-amber-500/5 text-[10px] uppercase tracking-wider text-slate-400">
              <tr><th class="p-3 font-bold">Time (IST)</th><th class="p-3 font-bold">Actor</th><th class="p-3 font-bold">Action</th><th class="p-3 font-bold">Target</th></tr>
            </thead>
            <tbody class="divide-y divide-white/5">
              <tr v-for="entry in auditLogs" :key="entry.id" class="transition-colors hover:bg-white/[0.03]">
                <td class="p-3 text-slate-300">{{ formatIndianDateTime(entry.created_at) }}</td>
                <td class="p-3 text-slate-300">{{ entry.actor_role || 'Unknown' }}</td>
                <td class="p-3"><span class="rounded-md bg-amber-500/15 px-1.5 py-0.5 text-xs font-bold text-amber-300">{{ entry.action }}</span></td>
                <td class="p-3 text-slate-400">{{ entry.target_type }} · {{ entry.target_id }}</td>
              </tr>
              <tr v-if="!auditLogs.length"><td colspan="4" class="p-8 text-center text-slate-500">No HR audit events recorded.</td></tr>
            </tbody>
          </table>
        </div>
      </template>

    </main>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import api from '../../services/axios'
import { getAuth } from '../../utils/auth'

const route = useRoute()
const canAccessAdminDashboard = getAuth().user?.role === 'admin'

const navItems = [
  { path: '/admin/hr/dashboard', label: 'Dashboard' },
  { path: '/admin/hr/employees', label: 'Employees' },
  { path: '/admin/hr/attendance', label: 'Attendance' },
  { path: '/admin/hr/attendance-corrections', label: 'Corrections' },
  { path: '/admin/hr/leaves', label: 'Leaves' },
  { path: '/admin/hr/queries', label: 'Queries' },
  { path: '/admin/hr/holidays', label: 'Holidays' },
  { path: '/admin/hr/settings', label: 'Leave policies' },
  { path: '/admin/hr/reports', label: 'Reports' },
  { path: '/admin/hr/audit-logs', label: 'Audit logs' },
]

const section = computed(() => route.path.split('/').pop() || 'dashboard')
const title = computed(() => route.params.id
  ? 'Employee details'
  : section.value === 'create'
    ? 'Create employee account'
    : navItems.find(item => item.path.endsWith(section.value))?.label || 'HR dashboard')

const loading = ref(false)
const saving = ref(false)
const error = ref('')
const notice = ref('')
const dashboard = ref({})
const employees = ref([])
const employeeDetail = ref(null)
const employeeEdit = reactive({})
const leaves = ref([])
const tickets = ref([])
const attendance = ref([])
const corrections = ref([])
const holidays = ref([])
const leaveTypes = ref([])
const auditLogs = ref([])
const search = ref('')
const leaveRemarks = reactive({})
const ticketReplies = reactive({})
const ticketStatuses = reactive({})
const newLeaveType = ref('')
const holidayForm = reactive({ date: '', name: '' })
const balanceForm = reactive({ user_id: '', leave_type_id: '', entitled_days: '' })
const announcementForm = reactive({ title: '', message: '' })
const form = reactive({
  full_name: '', official_email: '', designation: '', department: '', employment_type: 'full_time',
  joining_date: '', end_date: '', manager_id: '', personal_email: '', phone: '', work_mode: 'remote',
  working_hours: 8, monthly_compensation: '', payment_cycle: '', address: '', emergency_contact: '',
})
const dashboardCards = computed(() => [
  { label: 'Employees', value: dashboard.value.total_employees ?? 0 },
  { label: 'Active employees', value: dashboard.value.active_employees ?? 0 },
  { label: 'Active interns', value: dashboard.value.active_interns ?? 0 },
  { label: 'Present today', value: dashboard.value.present_today ?? 0 },
  { label: 'Not checked in today', value: dashboard.value.not_checked_in_today ?? 0 },
  { label: 'On leave today', value: dashboard.value.on_leave_today ?? 0 },
  { label: 'Pending leave requests', value: dashboard.value.pending_leave_requests ?? 0 },
  { label: 'Attendance corrections', value: dashboard.value.pending_attendance_corrections ?? 0 },
  { label: 'Open employee queries', value: dashboard.value.open_queries ?? 0 },
  { label: 'Internships ending in 30 days', value: dashboard.value.upcoming_intern_end_dates ?? 0 },
])

// ============ INDIAN TIMEZONE FORMATTERS ============
function formatIndianDate(value) {
  if (!value) return '—'
  const d = new Date(value.includes('T') ? value : `${value}T00:00:00`)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: '2-digit', month: 'short', year: 'numeric' })
}

function formatIndianTime(value) {
  if (!value) return '—'
  const hasTz = /(?:Z|[+-]\d{2}:\d{2})$/i.test(value)
  const d = new Date(hasTz ? value : `${value}Z`)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true })
}

function formatIndianDateTime(value) {
  if (!value) return '—'
  const hasTz = /(?:Z|[+-]\d{2}:\d{2})$/i.test(value)
  const d = new Date(hasTz ? value : `${value}Z`)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: true,
  })
}

function formatDuration(totalMinutes) {
  const minutes = Number(totalMinutes) || 0
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`
}

// ============ DATA LOADERS ============
async function load() {
  loading.value = true
  error.value = ''
  try {
    if (section.value === 'create') return
    if (route.params.id) {
      const { data } = await api.get(`/api/admin/hr/employees/${route.params.id}`)
      employeeDetail.value = data.employee
      Object.assign(employeeEdit, {
        official_email: data.employee.email || '',
        personal_email: data.employee.personal_email || '',
        phone: data.employee.phone || '',
        designation: data.employee.designation || '',
        department: data.employee.department || '',
        employment_type: data.employee.employment_type || 'full_time',
        joining_date: data.employee.joining_date || '',
        end_date: data.employee.end_date || '',
        manager_id: data.employee.manager_id ? String(data.employee.manager_id) : '',
        work_mode: data.employee.work_mode || 'remote',
        working_hours: data.employee.working_hours ?? 8,
        monthly_compensation: data.employee.monthly_compensation ?? '',
        payment_cycle: data.employee.payment_cycle || '',
        address: data.employee.address || '',
        emergency_contact: data.employee.emergency_contact || '',
      })
    } else if (section.value === 'dashboard') {
      const { data } = await api.get('/api/admin/hr/dashboard')
      dashboard.value = data
    } else if (section.value === 'employees' || section.value === 'settings') {
      const [employeeResponse, typeResponse] = await Promise.all([
        api.get('/api/admin/hr/employees', { params: { search: search.value } }),
        api.get('/api/admin/hr/leave-types'),
      ])
      employees.value = employeeResponse.data.items
      leaveTypes.value = typeResponse.data.items
    } else if (section.value === 'leaves') {
      const { data } = await api.get('/api/admin/hr/leaves', { params: { status: 'all' } })
      leaves.value = data.items
    } else if (section.value === 'queries') {
      const { data } = await api.get('/api/admin/hr/queries')
      tickets.value = data.items
    } else if (section.value === 'attendance') {
      const { data } = await api.get('/api/admin/hr/attendance')
      attendance.value = data.items
    } else if (section.value === 'attendance-corrections') {
      const { data } = await api.get('/api/admin/hr/attendance-corrections')
      corrections.value = data.items
    } else if (section.value === 'holidays') {
      const { data } = await api.get('/api/admin/hr/holidays')
      holidays.value = data.items
    } else if (section.value === 'audit-logs') {
      const { data } = await api.get('/api/admin/hr/audit-logs')
      auditLogs.value = data.items
    }
  } catch (requestError) {
    error.value = requestError.response?.data?.error || 'Unable to load HR information.'
  } finally {
    loading.value = false
  }
}

async function publishAnnouncement() {
  try {
    await api.post('/api/admin/hr/announcements', { ...announcementForm })
    Object.assign(announcementForm, { title: '', message: '' })
    notice.value = 'Announcement published and notifications queued.'
  } catch (requestError) {
    error.value = requestError.response?.data?.error || 'Unable to publish announcement.'
  }
}

async function downloadReport() {
  try {
    const response = await api.get('/api/admin/hr/reports/attendance.csv', { responseType: 'blob' })
    const url = URL.createObjectURL(response.data)
    const link = document.createElement('a')
    link.href = url
    link.download = 'hr-attendance-report.csv'
    link.click()
    URL.revokeObjectURL(url)
  } catch (requestError) {
    error.value = requestError.response?.data?.error || 'Unable to export report.'
  }
}

async function createEmployee() {
  saving.value = true
  error.value = ''
  try {
    const payload = { ...form }
    if (payload.manager_id) payload.manager_id = Number(payload.manager_id)
    if (payload.monthly_compensation === '') payload.monthly_compensation = null
    const { data } = await api.post('/api/admin/hr/employees', payload)
    notice.value = `Created ${data.employee.employee_id}. An activation email was sent.`
    Object.assign(form, {
      full_name: '', official_email: '', designation: '', department: '', employment_type: 'full_time',
      joining_date: '', end_date: '', manager_id: '', personal_email: '', phone: '', work_mode: 'remote',
      working_hours: 8, monthly_compensation: '', payment_cycle: '', address: '', emergency_contact: '',
    })
  } catch (requestError) {
    error.value = requestError.response?.data?.error || 'Unable to create employee.'
  } finally {
    saving.value = false
  }
}

async function toggleEmployee(employee) {
  try {
    await api.patch(`/api/admin/hr/employees/${employee.id}`, { active: !employee.active })
    notice.value = employee.active ? 'Employee account deactivated.' : 'Employee account activated.'
    if (route.params.id) {
      const { data } = await api.get(`/api/admin/hr/employees/${route.params.id}`)
      employeeDetail.value = data.employee
    } else {
      await load()
    }
  } catch (requestError) {
    error.value = requestError.response?.data?.error || 'Unable to update employee account.'
  }
}

async function saveEmployee() {
  saving.value = true
  error.value = ''
  try {
    const payload = {
      ...employeeEdit,
      manager_id: employeeEdit.manager_id ? Number(employeeEdit.manager_id) : null,
      monthly_compensation: employeeEdit.monthly_compensation === '' ? null : Number(employeeEdit.monthly_compensation),
    }
    const { data } = await api.patch(`/api/admin/hr/employees/${route.params.id}`, payload)
    employeeDetail.value = data.employee
    notice.value = 'Employee details saved.'
  } catch (requestError) {
    error.value = requestError.response?.data?.error || 'Unable to save employee details.'
  } finally {
    saving.value = false
  }
}

async function reviewLeave(id, decision) {
  try {
    await api.post(`/api/admin/hr/leaves/${id}/review`, { decision, remarks: leaveRemarks[id] || '' })
    notice.value = `Leave request ${decision}.`
    await load()
  } catch (requestError) {
    error.value = requestError.response?.data?.error || 'Unable to review leave request.'
  }
}

async function replyTicket(ticket) {
  try {
    await api.post(`/api/admin/hr/queries/${ticket.id}/reply`, {
      message: ticketReplies[ticket.id],
      status: ticketStatuses[ticket.id] || undefined,
    })
    ticketReplies[ticket.id] = ''
    notice.value = `Replied to ${ticket.ticket_ref}.`
    await load()
  } catch (requestError) {
    error.value = requestError.response?.data?.error || 'Unable to reply to the employee query.'
  }
}

async function reviewCorrection(id, decision) {
  try {
    await api.post(`/api/admin/hr/attendance-corrections/${id}/review`, { decision })
    notice.value = `Attendance correction ${decision}.`
    await load()
  } catch (requestError) {
    error.value = requestError.response?.data?.error || 'Unable to review attendance correction.'
  }
}

async function addHoliday() {
  try {
    await api.post('/api/admin/hr/holidays', { ...holidayForm })
    Object.assign(holidayForm, { date: '', name: '' })
    notice.value = 'Holiday added.'
    await load()
  } catch (requestError) {
    error.value = requestError.response?.data?.error || 'Unable to add holiday.'
  }
}

async function createLeaveType() {
  try {
    await api.post('/api/admin/hr/leave-types', { name: newLeaveType.value })
    newLeaveType.value = ''
    notice.value = 'Leave type added.'
    await load()
  } catch (requestError) {
    error.value = requestError.response?.data?.error || 'Unable to add leave type.'
  }
}

async function saveBalance() {
  try {
    await api.put('/api/admin/hr/leave-balances', {
      user_id: Number(balanceForm.user_id),
      leave_type_id: Number(balanceForm.leave_type_id),
      entitled_days: balanceForm.entitled_days,
    })
    notice.value = 'Leave balance saved.'
    Object.assign(balanceForm, { user_id: '', leave_type_id: '', entitled_days: '' })
  } catch (requestError) {
    error.value = requestError.response?.data?.error || 'Unable to save leave balance.'
  }
}

// ============ SCROLL REVEAL ============
let observer = null

function initReveal() {
  if (typeof window === 'undefined') return
  observer?.disconnect()
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active')
          observer?.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.08 }
  )
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.active)').forEach((el) => observer?.observe(el))
  }, 60)
}

watch(() => route.path, () => { load().then(initReveal) })
onMounted(() => { load().then(initReveal) })
onUnmounted(() => observer?.disconnect())
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

:global(body) {
  font-family: 'Outfit', 'Manrope', ui-sans-serif, system-ui, sans-serif;
}

.field {
  display: block;
  width: 100%;
  margin-top: 0.25rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  padding: 0.55rem 0.75rem;
  color: #f1f5f9;
  font-size: 0.875rem;
  font-weight: 500;
  outline: none;
  transition: border-color 0.2s, background-color 0.2s, box-shadow 0.2s;
  backdrop-filter: blur(8px);
}
.field::placeholder { color: rgba(148, 163, 184, 0.7); }
.field:focus {
  border-color: rgba(245, 158, 11, 0.6);
  background: rgba(255, 255, 255, 0.08);
  box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.15);
}
.field option { background: #12111c; color: #f1f5f9; }

/* Hide horizontal scrollbar on nav pills */
.scrollbar-hide::-webkit-scrollbar { display: none; }
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }

/* Transitions */
.drop-enter-active, .drop-leave-active { transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1); }
.drop-enter-from, .drop-leave-to { opacity: 0; transform: translateY(-8px) scale(0.98); }

/* Scroll reveal */
.reveal {
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
  animation: revealFallback 0.01s 1.5s forwards;
}
.reveal.active { opacity: 1; transform: translateY(0); }
@keyframes revealFallback { to { opacity: 1; transform: none; } }

::-webkit-scrollbar { width: 8px; height: 8px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, rgba(245, 158, 11, 0.5), rgba(234, 88, 12, 0.5));
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, rgba(245, 158, 11, 0.8), rgba(234, 88, 12, 0.8));
}

@media (prefers-reduced-motion: reduce) {
  .reveal { opacity: 1; transform: none; transition: none; }
  * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
}
</style>