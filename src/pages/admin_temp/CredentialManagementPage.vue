<template>
  <!-- Theme toggle + page wrapper (kept root simple) -->
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
    <div class="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">

      <div class="mb-6">
        <div>
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Credential management
          </h1>
          <p class="text-slate-500 dark:text-slate-400 mt-1 text-sm sm:text-base">
            Add, edit and delete internships, jobs, certificates and other credentials.
          </p>
        </div>
      </div>

      <!-- Form card -->
      <form
        class="grid gap-4 rounded-2xl bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 md:grid-cols-2"
        @submit.prevent="saveCredential"
      >
        <select
          v-model="form.credential_type"
          class="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-sm text-slate-900 dark:text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          required
        >
          <option value="certificate">Certificate</option>
          <option value="internship">Internship</option>
          <option value="job">Job</option>
          <option value="other">Other</option>
        </select>

        <input
          v-model="form.credential_number"
          class="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-sm text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          placeholder="Credential number (optional)"
        />

        <input
          v-model="form.holder_name"
          class="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-sm text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          placeholder="Holder name"
          required
        />

        <input
          v-model="form.holder_email"
          class="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-sm text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          type="email"
          placeholder="Holder email"
        />

        <input
          v-model="form.title"
          class="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-sm text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          placeholder="Title / role / program"
          required
        />

        <input
          v-model="form.organization"
          class="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-sm text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          placeholder="Organization"
          required
        />

        <input
          v-model="form.start_date"
          class="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-sm text-slate-900 dark:text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          type="date"
        />

        <input
          v-model="form.end_date"
          class="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-sm text-slate-900 dark:text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          type="date"
        />

        <input
          v-model="form.issue_date"
          class="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-sm text-slate-900 dark:text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          type="date"
          required
        />

        <select
          v-model="form.status"
          class="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-sm text-slate-900 dark:text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
        >
          <option value="verified">Verified</option>
          <option value="revoked">Revoked</option>
          <option value="expired">Expired</option>
        </select>

        <textarea
          v-model="form.description"
          class="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-sm text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors md:col-span-2 resize-y min-h-[80px]"
          placeholder="Details shown on verification"
        ></textarea>

        <button
          class="rounded-lg bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-60 disabled:cursor-not-allowed px-4 py-2.5 font-semibold text-white text-sm shadow-sm transition-colors md:col-span-2"
          :disabled="saving"
        >
          {{ saving ? 'Saving…' : editingCredentialId ? 'Save changes' : 'Add credential' }}
        </button>
        <button
          v-if="editingCredentialId"
          type="button"
          class="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2.5 font-semibold text-slate-700 dark:text-slate-200 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 md:col-span-2"
          :disabled="saving"
          @click="cancelEdit"
        >
          Cancel editing
        </button>
      </form>

      <!-- Feedback message -->
      <p v-if="message" class="my-4 text-sm font-medium" :class="messageType === 'error' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'">
        {{ message }}
      </p>

      <!-- Table card -->
      <div class="mt-6 overflow-x-auto rounded-2xl bg-white dark:bg-slate-900 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800">
        <table class="w-full text-left text-sm">
          <thead>
            <tr class="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
              <th class="p-3 font-semibold text-slate-600 dark:text-slate-300">Number</th>
              <th class="p-3 font-semibold text-slate-600 dark:text-slate-300">Type</th>
              <th class="p-3 font-semibold text-slate-600 dark:text-slate-300">Holder</th>
              <th class="p-3 font-semibold text-slate-600 dark:text-slate-300">Title</th>
              <th class="p-3 font-semibold text-slate-600 dark:text-slate-300">Status</th>
              <th class="p-3 font-semibold text-slate-600 dark:text-slate-300">Token</th>
              <th class="p-3 font-semibold text-slate-600 dark:text-slate-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="item in credentials"
              :key="item.id"
              class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
            >
              <td class="p-3 text-slate-700 dark:text-slate-300">{{ item.credential_number }}</td>
              <td class="p-3 capitalize text-slate-700 dark:text-slate-300">{{ item.credential_type }}</td>
              <td class="p-3 text-slate-700 dark:text-slate-300">{{ item.holder_name }}</td>
              <td class="p-3 text-slate-700 dark:text-slate-300">{{ item.title }}</td>
              <td class="p-3">
                <span
                  class="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium capitalize"
                  :class="{
                    'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300': item.status === 'verified',
                    'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300': item.status === 'revoked',
                    'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300': item.status === 'expired',
                    'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300': !['verified','revoked','expired'].includes(item.status)
                  }"
                >
                  {{ item.status }}
                </span>
              </td>
              <td class="p-3 font-mono text-xs text-slate-500 dark:text-slate-400 break-all">
                {{ item.verification_token }}
              </td>
              <td class="p-3">
                <div class="flex gap-2">
                  <button
                    type="button"
                    class="rounded-md bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-300 dark:hover:bg-indigo-500/20"
                    @click="editCredential(item)"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    class="rounded-md bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-50 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20"
                    :disabled="deletingId === item.id"
                    @click="deleteCredential(item)"
                  >
                    {{ deletingId === item.id ? 'Deleting…' : 'Delete' }}
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <p v-if="loading" class="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Loading credentials…
        </p>
        <p v-else-if="!credentials.length" class="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          No credentials added yet.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from '../../services/axios.js'

const today = new Date().toISOString().slice(0, 10)
const credentials = ref([])
const saving = ref(false)
const loading = ref(false)
const deletingId = ref(null)
const editingCredentialId = ref(null)
const message = ref('')
const messageType = ref('success')

const emptyForm = () => ({
  credential_type: 'certificate',
  credential_number: '',
  holder_name: '',
  holder_email: '',
  title: '',
  organization: 'Educational Society',
  start_date: '',
  end_date: '',
  issue_date: today,
  status: 'verified',
  description: ''
})
const form = ref(emptyForm())

const load = async () => {
  loading.value = true
  try {
    credentials.value = (await axios.get('/api/admin/credentials')).data
  } catch (error) {
    messageType.value = 'error'
    message.value = error.response?.data?.error || 'Unable to load credentials.'
  } finally {
    loading.value = false
  }
}

const editCredential = (credential) => {
  editingCredentialId.value = credential.id
  form.value = {
    ...emptyForm(),
    ...credential,
    start_date: credential.start_date || '',
    end_date: credential.end_date || '',
    issue_date: credential.issue_date || ''
  }
  message.value = ''
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const cancelEdit = () => {
  editingCredentialId.value = null
  form.value = emptyForm()
  message.value = ''
}

const saveCredential = async () => {
  saving.value = true
  message.value = ''
  messageType.value = 'success'
  try {
    if (editingCredentialId.value) {
      await axios.put(`/api/admin/credentials/${editingCredentialId.value}`, form.value)
      message.value = 'Credential updated successfully.'
      editingCredentialId.value = null
      form.value = emptyForm()
    } else {
      await axios.post('/api/admin/credentials', form.value)
      message.value = 'Credential added successfully.'
      form.value = emptyForm()
    }
    await load()
  } catch (error) {
    messageType.value = 'error'
    message.value = error.response?.data?.error || 'Unable to save credential.'
  } finally { saving.value = false }
}

const deleteCredential = async (credential) => {
  if (!window.confirm(`Delete credential ${credential.credential_number}? This cannot be undone.`)) return

  deletingId.value = credential.id
  message.value = ''
  try {
    await axios.delete(`/api/admin/credentials/${credential.id}`)
    if (editingCredentialId.value === credential.id) cancelEdit()
    credentials.value = credentials.value.filter(item => item.id !== credential.id)
    messageType.value = 'success'
    message.value = 'Credential deleted successfully.'
  } catch (error) {
    messageType.value = 'error'
    message.value = error.response?.data?.error || 'Unable to delete credential.'
  } finally {
    deletingId.value = null
  }
}

onMounted(load)
</script>