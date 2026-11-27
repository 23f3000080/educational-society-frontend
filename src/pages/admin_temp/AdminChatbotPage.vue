<template>
  <main class="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
    <header class="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p class="text-sm font-semibold uppercase tracking-wide text-cyan-600 dark:text-cyan-400">EduAssist</p>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Chatbot management</h1>
      </div>
      <label class="text-sm text-gray-600 dark:text-gray-300">
        Analytics period
        <select v-model.number="days" class="ml-2 rounded-lg border border-gray-300 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-900 dark:text-white" @change="loadAnalytics">
          <option :value="7">7 days</option>
          <option :value="30">30 days</option>
          <option :value="90">90 days</option>
        </select>
      </label>
    </header>

    <p v-if="errorMessage" role="alert" class="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">{{ errorMessage }}</p>
    <p v-if="successMessage" role="status" class="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">{{ successMessage }}</p>

    <section class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <article v-for="metric in metrics" :key="metric.label" class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <p class="text-sm text-gray-500 dark:text-gray-400">{{ metric.label }}</p>
        <p class="mt-1 text-2xl font-bold text-gray-900 dark:text-white">{{ metric.value ?? '—' }}</p>
      </article>
    </section>

    <section class="grid gap-4 lg:grid-cols-2">
      <article class="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <h2 class="mb-3 font-semibold text-gray-900 dark:text-white">Top intents</h2>
        <p v-if="!analytics?.top_intents?.length" class="text-sm text-gray-500">No intent data for this period.</p>
        <div v-for="item in analytics?.top_intents || []" :key="item.intent" class="mb-2 flex justify-between gap-3 text-sm">
          <span class="truncate text-gray-700 dark:text-gray-300">{{ item.intent }}</span><strong class="text-gray-900 dark:text-white">{{ item.count }}</strong>
        </div>
      </article>
      <article class="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <h2 class="mb-3 font-semibold text-gray-900 dark:text-white">Recent daily messages</h2>
        <div class="flex h-32 items-end gap-1">
          <div v-for="item in analytics?.daily_messages || []" :key="item.date" class="group flex min-w-0 flex-1 flex-col items-center justify-end">
            <span class="mb-1 hidden text-[10px] text-gray-500 group-hover:block">{{ item.count }}</span>
            <div class="w-full rounded-t bg-cyan-500" :style="{ height: `${Math.max(3, (item.count / maxDailyMessages) * 100)}%` }" :title="`${item.date}: ${item.count}`"></div>
          </div>
        </div>
        <p class="mt-2 text-right text-xs text-gray-500 dark:text-gray-400">Messages/day over the selected period</p>
      </article>
    </section>

    <section class="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
      <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="font-semibold text-gray-900 dark:text-white">Knowledge documents</h2>
          <p class="text-xs text-gray-500 dark:text-gray-400">Only active, public documents are used in general chatbot answers.</p>
        </div>
        <button type="button" class="rounded-lg bg-cyan-600 px-3 py-2 text-sm font-semibold text-white hover:bg-cyan-700" @click="startNewDocument">Add document</button>
      </div>

      <form v-if="editing" class="mb-5 grid gap-3 rounded-lg bg-slate-50 p-3 dark:bg-gray-950/50 sm:grid-cols-2" @submit.prevent="saveDocument">
        <label class="text-sm text-gray-700 dark:text-gray-300">Title
          <input v-model.trim="documentForm.title" required maxlength="200" class="mt-1 w-full rounded border border-gray-300 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-900 dark:text-white" />
        </label>
        <label class="text-sm text-gray-700 dark:text-gray-300">Category
          <input v-model.trim="documentForm.category" required maxlength="80" class="mt-1 w-full rounded border border-gray-300 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-900 dark:text-white" />
        </label>
        <label class="text-sm text-gray-700 dark:text-gray-300 sm:col-span-2">Content
          <textarea v-model.trim="documentForm.content" required maxlength="20000" rows="5" class="mt-1 w-full rounded border border-gray-300 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-900 dark:text-white"></textarea>
        </label>
        <label class="text-sm text-gray-700 dark:text-gray-300 sm:col-span-2">Source URL (HTTPS)
          <input v-model.trim="documentForm.source_url" type="url" class="mt-1 w-full rounded border border-gray-300 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-900 dark:text-white" />
        </label>
        <label class="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"><input v-model="documentForm.is_active" type="checkbox" /> Active</label>
        <label class="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"><input v-model="documentForm.is_public" type="checkbox" /> Publicly retrievable</label>
        <div class="flex gap-2 sm:col-span-2">
          <button :disabled="saving" class="rounded-lg bg-cyan-600 px-3 py-2 text-sm font-semibold text-white disabled:opacity-50">{{ saving ? 'Saving…' : 'Save document' }}</button>
          <button type="button" class="rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:text-gray-200" @click="editing = false">Cancel</button>
        </div>
      </form>

      <div v-if="!documents.length" class="py-5 text-sm text-gray-500 dark:text-gray-400">No knowledge documents have been added.</div>
      <div v-for="document in documents" :key="document.id" class="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 py-3 dark:border-gray-800">
        <div class="min-w-0">
          <p class="truncate font-medium text-gray-900 dark:text-white">{{ document.title }}</p>
          <p class="text-xs text-gray-500 dark:text-gray-400">{{ document.category }} · {{ document.is_active ? 'Active' : 'Archived' }} · {{ document.is_public ? 'Public' : 'Private' }}</p>
        </div>
        <div class="flex gap-2">
          <button type="button" class="rounded border border-gray-300 px-2.5 py-1 text-xs dark:border-gray-700 dark:text-gray-200" @click="editDocument(document)">Edit</button>
          <button v-if="document.is_active" type="button" class="rounded border border-red-200 px-2.5 py-1 text-xs text-red-700 dark:border-red-900 dark:text-red-300" @click="archiveDocument(document)">Archive</button>
        </div>
      </div>
    </section>

    <section class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div class="p-4">
        <h2 class="font-semibold text-gray-900 dark:text-white">Admissions leads</h2>
        <p class="text-xs text-gray-500 dark:text-gray-400">Details are collected only after the visitor explicitly consents.</p>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full min-w-[600px] text-left text-sm">
          <thead class="bg-slate-50 text-xs uppercase text-gray-500 dark:bg-gray-950/50 dark:text-gray-400"><tr><th class="px-4 py-3">Name</th><th class="px-4 py-3">Email</th><th class="px-4 py-3">Consent</th><th class="px-4 py-3">Created</th></tr></thead>
          <tbody>
            <tr v-for="lead in leads" :key="lead.id" class="border-t border-gray-100 dark:border-gray-800">
              <td class="px-4 py-3 text-gray-900 dark:text-white">{{ lead.full_name }}</td>
              <td class="px-4 py-3 text-gray-700 dark:text-gray-300">{{ lead.email }}</td>
              <td class="px-4 py-3 text-gray-700 dark:text-gray-300">{{ lead.marketing_consent ? 'Yes' : 'No' }}</td>
              <td class="px-4 py-3 text-gray-700 dark:text-gray-300">{{ formatDate(lead.created_at) }}</td>
            </tr>
            <tr v-if="!leads.length"><td colspan="4" class="px-4 py-6 text-center text-gray-500">No leads recorded.</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import api from '../../services/axios'

const days = ref(30)
const analytics = ref(null)
const documents = ref([])
const leads = ref([])
const editing = ref(false)
const editingId = ref(null)
const saving = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const documentForm = reactive({
  title: '',
  content: '',
  category: 'general',
  source_url: '',
  is_active: true,
  is_public: true
})

const metrics = computed(() => {
  const kpis = analytics.value?.kpis || {}
  return [
    { label: 'Conversations', value: kpis.conversations },
    { label: 'Messages', value: kpis.messages },
    { label: 'Leads', value: kpis.leads },
    { label: 'Positive feedback', value: kpis.positive_feedback_percent == null ? '—' : `${kpis.positive_feedback_percent}%` },
    { label: 'Fallback responses', value: kpis.fallback_responses },
    { label: 'Prompt tokens', value: kpis.prompt_tokens },
    { label: 'Completion tokens', value: kpis.completion_tokens },
    { label: 'Feedback received', value: kpis.feedback_count }
  ]
})
const maxDailyMessages = computed(() => Math.max(1, ...(analytics.value?.daily_messages || []).map((item) => item.count)))

function resetMessages() {
  errorMessage.value = ''
  successMessage.value = ''
}

async function loadAnalytics() {
  resetMessages()
  try {
    const { data } = await api.get('/api/admin/chatbot/analytics', { params: { days: days.value } })
    analytics.value = data
  } catch (error) {
    errorMessage.value = error.response?.data?.error || 'Could not load chatbot analytics.'
  }
}

async function loadDocuments() {
  const { data } = await api.get('/api/admin/chatbot/knowledge')
  documents.value = data.documents || []
}

async function loadLeads() {
  const { data } = await api.get('/api/admin/chatbot/leads', { params: { limit: 50 } })
  leads.value = data.leads || []
}

function startNewDocument() {
  editingId.value = null
  Object.assign(documentForm, { title: '', content: '', category: 'general', source_url: '', is_active: true, is_public: true })
  editing.value = true
  resetMessages()
}

function editDocument(document) {
  editingId.value = document.id
  Object.assign(documentForm, {
    title: document.title,
    content: document.content,
    category: document.category,
    source_url: document.source_url || '',
    is_active: document.is_active,
    is_public: document.is_public
  })
  editing.value = true
  resetMessages()
}

async function saveDocument() {
  saving.value = true
  resetMessages()
  const payload = { ...documentForm, source_url: documentForm.source_url || null }
  try {
    if (editingId.value) {
      await api.put(`/api/admin/chatbot/knowledge/${editingId.value}`, payload)
    } else {
      await api.post('/api/admin/chatbot/knowledge', payload)
    }
    editing.value = false
    successMessage.value = 'Knowledge document saved.'
    await loadDocuments()
  } catch (error) {
    errorMessage.value = error.response?.data?.error || 'Could not save this document.'
  } finally {
    saving.value = false
  }
}

async function archiveDocument(document) {
  resetMessages()
  try {
    await api.delete(`/api/admin/chatbot/knowledge/${document.id}`)
    successMessage.value = 'Knowledge document archived.'
    await loadDocuments()
  } catch (error) {
    errorMessage.value = error.response?.data?.error || 'Could not archive this document.'
  }
}

function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(date)
}

onMounted(async () => {
  try {
    await Promise.all([loadAnalytics(), loadDocuments(), loadLeads()])
  } catch (error) {
    errorMessage.value = error.response?.data?.error || 'Could not load chatbot management data.'
  }
})
</script>
