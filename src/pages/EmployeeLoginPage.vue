<template>
  <main class="min-h-screen bg-slate-50 px-4 py-12 text-slate-900 dark:bg-slate-950 dark:text-white">
    <section class="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900">
      <router-link to="/" class="text-sm font-semibold text-blue-700 dark:text-blue-300">Educational Society</router-link>
      <h1 class="mt-6 text-2xl font-bold">{{ title }}</h1>
      <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">{{ description }}</p>

      <form class="mt-6 space-y-4" @submit.prevent="submit">
        <label v-if="mode !== 'activate'" class="block text-sm font-medium">
          {{ mode === 'login' ? 'Email Address or Employee ID' : 'Official email address' }}
          <input
            v-model.trim="emailOrId"
            :type="mode === 'login' ? 'text' : 'email'"
            autocomplete="username"
            required
            class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-950"
          />
        </label>

        <label v-if="mode === 'login'" class="block text-sm font-medium">
          Password
          <input v-model="password" type="password" autocomplete="current-password" required class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-950" />
        </label>

        <label v-if="mode === 'reset'" class="block text-sm font-medium">
          Verification code
          <input v-model.trim="code" inputmode="numeric" autocomplete="one-time-code" required class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-950" />
        </label>

        <label v-if="mode === 'reset' || mode === 'activate'" class="block text-sm font-medium">
          New password
          <input v-model="password" type="password" autocomplete="new-password" minlength="10" required class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-950" />
          <span class="mt-1 block text-xs text-slate-500">Use at least 10 characters.</span>
        </label>

        <label v-if="mode === 'login'" class="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          <input v-model="rememberMe" type="checkbox" class="rounded border-slate-300 text-blue-600" />
          Remember me on this device
        </label>

        <p v-if="error" role="alert" class="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">{{ error }}</p>
        <p v-if="message" role="status" class="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">{{ message }}</p>

        <button :disabled="busy" class="w-full rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800 disabled:cursor-wait disabled:opacity-60">
          {{ busy ? 'Please wait...' : buttonText }}
        </button>
      </form>

      <div class="mt-5 flex flex-wrap justify-between gap-3 text-sm">
        <router-link v-if="mode === 'login'" to="/employee/forgot-password" class="text-blue-700 hover:underline dark:text-blue-300">Forgot password?</router-link>
        <router-link v-if="mode !== 'login'" to="/employee/login" class="text-blue-700 hover:underline dark:text-blue-300">Back to employee login</router-link>
        <span v-if="mode === 'login'" class="text-slate-500">Employee access only</span>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../services/axios'

const route = useRoute()
const router = useRouter()
const emailOrId = ref(String(route.query.email || ''))
const password = ref('')
const code = ref('')
const rememberMe = ref(false)
const busy = ref(false)
const error = ref('')
const message = ref('')

const mode = computed(() => {
  if (route.path.endsWith('/activate')) return 'activate'
  if (route.path.endsWith('/forgot-password')) return 'forgot'
  if (route.path.endsWith('/reset-password')) return 'reset'
  return 'login'
})
const title = computed(() => ({
  login: 'Employee portal',
  forgot: 'Reset your password',
  reset: 'Choose a new password',
  activate: 'Activate your account',
}[mode.value]))
const description = computed(() => mode.value === 'login'
  ? 'Sign in with your official email address or employee ID.'
  : 'Use your official account details to securely restore access.')
const buttonText = computed(() => ({
  login: 'Sign in',
  forgot: 'Send reset code',
  reset: 'Reset password',
  activate: 'Set password and activate',
}[mode.value]))

async function submit() {
  error.value = ''
  message.value = ''
  busy.value = true
  try {
    if (mode.value === 'login') {
      const { data } = await api.post('/api/employee/auth/login', {
        identifier: emailOrId.value,
        password: password.value,
      })
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      sessionStorage.removeItem('token')
      sessionStorage.removeItem('user')
      const storage = rememberMe.value ? localStorage : sessionStorage
      storage.setItem('token', data.token)
      storage.setItem('user', JSON.stringify(data.user))
      await router.replace('/employee/dashboard')
    } else if (mode.value === 'forgot') {
      await api.post('/api/employee/auth/forgot-password', { email: emailOrId.value })
      message.value = 'If an active employee account exists, reset instructions have been sent.'
      await router.replace({ path: '/employee/reset-password', query: { email: emailOrId.value } })
    } else if (mode.value === 'reset') {
      const email = String(route.query.email || emailOrId.value).trim().toLowerCase()
      await api.post('/api/employee/auth/verify-reset-code', { email, code: code.value })
      await api.post('/api/employee/auth/reset-password', { email, new_password: password.value })
      message.value = 'Password reset. You can now sign in.'
      await router.replace('/employee/login')
    } else {
      await api.post('/api/employee/auth/activate', {
        token: route.query.token,
        password: password.value,
      })
      message.value = 'Account activated. You can now sign in.'
      await router.replace('/employee/login')
    }
  } catch (requestError) {
    error.value = requestError.response?.data?.error || 'Unable to complete this request. Please try again.'
  } finally {
    busy.value = false
  }
}
</script>
