<template>
  <main class="min-h-screen bg-slate-50 dark:bg-slate-900 px-4 py-12">
    <section class="mx-auto max-w-2xl rounded-2xl bg-white dark:bg-slate-800 p-6 shadow-lg">
      <h1 class="text-2xl font-bold text-slate-900 dark:text-white">Verify credential</h1>
      <p class="mt-2 text-slate-600 dark:text-slate-300">Enter the verification token printed on the document.</p>
      <div class="mt-6 flex gap-2">
        <input v-model="token" class="min-w-0 flex-1 rounded-lg border px-3 py-2 dark:bg-slate-700 dark:text-white"
          placeholder="Verification token" @keyup.enter="verify" />
        <button class="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white disabled:opacity-50"
          :disabled="loading || !token.trim()" @click="verify">Verify</button>
      </div>
      <p v-if="error" class="mt-5 rounded-lg bg-red-50 p-4 text-red-700">{{ error }}</p>
      <div v-if="result" class="mt-5 rounded-lg border p-5 dark:border-slate-600">
        <div class="flex items-center justify-between gap-3">
          <h2 class="text-xl font-semibold text-slate-900 dark:text-white">{{ result.title }}</h2>
          <span :class="result.valid ? 'text-green-600' : 'text-red-600'" class="font-semibold">
            {{ result.valid ? 'Verified' : result.status }}
          </span>
        </div>
        <dl class="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div><dt class="text-slate-500">Type</dt><dd class="font-medium">{{ result.credential_type }}</dd></div>
          <div><dt class="text-slate-500">Credential number</dt><dd class="font-medium">{{ result.credential_number }}</dd></div>
          <div><dt class="text-slate-500">Holder</dt><dd class="font-medium">{{ result.holder_name }}</dd></div>
          <div><dt class="text-slate-500">Organization</dt><dd class="font-medium">{{ result.organization }}</dd></div>
          <div><dt class="text-slate-500">Issue date</dt><dd class="font-medium">{{ result.issue_date || '—' }}</dd></div>
          <div v-if="result.start_date"><dt class="text-slate-500">Period</dt><dd class="font-medium">{{ result.start_date }} to {{ result.end_date || 'Present' }}</dd></div>
        </dl>
        <p v-if="result.description" class="mt-4 text-slate-700 dark:text-slate-200">{{ result.description }}</p>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from '../services/axios.js'

const route = useRoute()
const token = ref(route.params.token || '')
const result = ref(null)
const error = ref('')
const loading = ref(false)

const verify = async () => {
  error.value = ''
  result.value = null
  loading.value = true
  try {
    const response = await axios.get(`/verify-credential/${encodeURIComponent(token.value.trim())}`)
    result.value = response.data
  } catch (requestError) {
    error.value = requestError.response?.data?.error || 'Unable to verify this credential.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  if (token.value) verify()
})
</script>
