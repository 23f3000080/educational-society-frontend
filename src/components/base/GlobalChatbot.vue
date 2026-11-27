<template>
  <div class="fixed bottom-5 right-5 z-9999">
    <transition name="chat-fade">
      <section
        v-if="open"
        class="mb-3 flex h-[min(74vh,650px)] w-[min(94vw,420px)] flex-col overflow-hidden rounded-2xl border border-cyan-200 bg-white shadow-2xl dark:border-cyan-900 dark:bg-gray-900"
        aria-label="EduAssist chat"
      >
        <header class="flex items-center justify-between bg-gradient-to-r from-cyan-600 to-blue-600 px-4 py-3 text-white">
          <div>
            <p class="text-sm font-semibold">{{ assistantName }}</p>
            <p class="text-[11px] text-cyan-100">Educational Society assistant</p>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="rounded-lg bg-white/10 px-2.5 py-1 text-xs hover:bg-white/20" @click="toggleHistory">
              {{ historyVisible ? 'Chat' : 'History' }}
            </button>
            <button type="button" class="rounded-lg bg-white/10 px-2.5 py-1 text-xs hover:bg-white/20" @click="newConversation">
              New
            </button>
            <button type="button" class="rounded-lg bg-white/10 p-1.5 hover:bg-white/20" aria-label="Close chatbot" title="Close chatbot" @click="open = false">
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </button>
          </div>
        </header>

        <aside v-if="historyVisible" class="min-h-0 flex-1 overflow-y-auto bg-slate-50 p-3 dark:bg-gray-950/40">
          <p v-if="!conversations.length" class="p-3 text-sm text-gray-500 dark:text-gray-400">No saved chats yet.</p>
          <div v-for="conversation in conversations" :key="conversation.id" class="mb-2 flex items-center gap-2">
            <button
              type="button"
              class="min-w-0 flex-1 truncate rounded-lg border border-gray-200 bg-white px-3 py-2 text-left text-sm text-gray-800 hover:border-cyan-400 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              @click="openConversation(conversation.id)"
            >
              {{ conversation.title }}
            </button>
            <button type="button" class="rounded-lg px-2 py-2 text-xs text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40" :aria-label="`Delete ${conversation.title}`" @click="deleteConversation(conversation.id)">
              Delete
            </button>
          </div>
        </aside>

        <div v-else ref="messageContainer" class="min-h-0 flex-1 space-y-3 overflow-y-auto bg-slate-50 px-3 py-3 dark:bg-gray-950/40">
          <article
            v-for="item in messages"
            :key="item.id || item.localId"
            :class="[
              'max-w-[94%] rounded-2xl px-3 py-2 text-sm leading-6',
              item.role === 'user'
                ? 'ml-auto bg-cyan-600 text-white'
                : 'mr-auto border border-gray-200 bg-white text-gray-800 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100'
            ]"
          >
            <p class="whitespace-pre-wrap">{{ item.content }}</p>
            <div v-if="item.components?.length" class="mt-2 space-y-2">
              <template v-for="(component, componentIndex) in item.components" :key="`${item.id || item.localId}-${componentIndex}`">
                <div v-if="component.type === 'course_cards' || component.type === 'bootcamp_cards'" class="space-y-2">
                  <article v-for="card in component.items" :key="card.id" class="rounded-lg border border-cyan-100 bg-cyan-50 p-2.5 dark:border-cyan-900 dark:bg-cyan-950/30">
                    <p class="font-semibold">{{ card.title }}</p>
                    <p v-if="card.subject || card.class_level" class="text-xs opacity-75">{{ [card.subject, card.class_level].filter(Boolean).join(' · ') }}</p>
                    <p v-if="card.fee !== undefined" class="text-xs opacity-75">{{ card.currency || 'INR' }} {{ card.fee ?? 'Contact us' }}</p>
                    <p v-if="card.start_date" class="text-xs opacity-75">Starts {{ card.start_date }}</p>
                    <p v-if="card.registration_open !== undefined" class="text-xs" :class="card.registration_open ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-600 dark:text-red-300'">
                      {{ card.registration_open ? 'Registration open' : 'Registration closed' }}
                    </p>
                    <a
                      v-if="card.href"
                      :href="card.href"
                      class="mt-1 inline-block text-xs font-semibold text-cyan-700 underline dark:text-cyan-300"
                      @click="trackCardClick(component.type, card)"
                    >{{ component.type === 'bootcamp_cards' ? 'View bootcamp' : 'View course' }}</a>
                  </article>
                </div>

                <div v-else-if="component.type === 'lead_form'" class="rounded-lg border border-gray-200 p-3 dark:border-gray-700">
                  <form class="space-y-2" @submit.prevent="submitLead">
                    <label class="block text-xs">Name
                      <input v-model.trim="leadForm.full_name" required maxlength="150" class="mt-1 w-full rounded border border-gray-300 bg-white px-2 py-1.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white" />
                    </label>
                    <label class="block text-xs">Email
                      <input v-model.trim="leadForm.email" required type="email" maxlength="255" class="mt-1 w-full rounded border border-gray-300 bg-white px-2 py-1.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white" />
                    </label>
                    <label class="flex items-start gap-2 text-xs leading-4">
                      <input v-model="leadForm.marketing_consent" required type="checkbox" class="mt-0.5" />
                      I consent to receive course and admissions updates.
                    </label>
                    <button class="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50" :disabled="leadSubmitting">
                      {{ leadSubmitting ? 'Submitting…' : 'Share my details' }}
                    </button>
                    <p v-if="leadMessage" class="text-xs">{{ leadMessage }}</p>
                  </form>
                </div>

                <div v-else-if="component.type === 'confirm_action'" class="flex gap-2">
                  <button type="button" class="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50" :disabled="!!actionSubmitting" @click="confirmSupportAction(item, component)">
                    {{ actionSubmitting === component.action_id ? 'Sending…' : component.label || 'Confirm' }}
                  </button>
                  <button type="button" class="rounded-lg border border-gray-300 px-3 py-1.5 text-xs dark:border-gray-700" :disabled="!!actionSubmitting" @click="cancelSupportAction(item, component)">
                    Cancel
                  </button>
                </div>
              </template>
            </div>
            <div v-if="item.role === 'assistant' && item.sources?.length" class="mt-2 border-t border-gray-200/70 pt-2 text-[11px] text-gray-500 dark:border-gray-700 dark:text-gray-400">
              Sources: {{ item.sources.map((source) => source.title).join(' | ') }}
            </div>
            <div v-if="item.role === 'assistant' && item.id" class="mt-2 flex items-center gap-2 text-[11px] text-gray-500 dark:text-gray-400">
              <span>Helpful?</span>
              <button type="button" :aria-pressed="item.feedback?.rating === 'positive'" @click="sendFeedback(item, 'positive')">👍</button>
              <button type="button" :aria-pressed="item.feedback?.rating === 'negative'" @click="sendFeedback(item, 'negative')">👎</button>
              <span v-if="item.feedback">Thanks for the feedback.</span>
            </div>
          </article>

          <p v-if="loading" class="mr-auto rounded-2xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300">
            {{ streamingText || 'Thinking…' }}
          </p>
          <p v-if="errorMessage" class="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300">{{ errorMessage }}</p>
        </div>

        <footer v-if="!historyVisible" class="border-t border-gray-200 bg-white px-3 py-3 dark:border-gray-800 dark:bg-gray-900">
          <div v-if="suggestions.length && messages.length <= 1" class="mb-2 flex flex-wrap gap-2">
            <button v-for="suggestion in suggestions" :key="suggestion" type="button" @click="sendMessage(suggestion)" class="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700 hover:bg-cyan-100 dark:border-cyan-900 dark:bg-cyan-950/40 dark:text-cyan-300">
              {{ suggestion }}
            </button>
          </div>
          <form class="flex items-end gap-2" @submit.prevent="submitInput">
            <textarea v-model="inputMessage" rows="1" maxlength="4000" placeholder="Ask about admissions, courses and more…" class="max-h-28 min-h-10 w-full resize-y rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-cyan-500 dark:border-gray-700 dark:bg-gray-950/60 dark:text-gray-100"></textarea>
            <button type="submit" :disabled="loading" class="rounded-xl bg-cyan-600 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60">Send</button>
          </form>
        </footer>
      </section>
    </transition>

    <button
      type="button"
      @click="toggleWidget"
      class="chat-launcher group relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 via-teal-500 to-blue-600 shadow-2xl transition hover:scale-105"
      :aria-label="open ? 'Close chatbot' : 'Open chatbot'"
    >
      <svg v-if="!open" class="h-8 w-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="5" width="14" height="14" rx="3" stroke="white" stroke-width="1.8" />
        <circle cx="9" cy="10" r="1.5" fill="white" />
        <circle cx="15" cy="10" r="1.5" fill="white" />
        <path d="M8 15C9 16.5 11 17 12 17C13 17 15 16.5 16 15" stroke="white" stroke-width="1.5" stroke-linecap="round" />
      </svg>
      <svg v-else class="h-8 w-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M6 6L18 18M18 6L6 18" stroke="white" stroke-width="2" stroke-linecap="round" />
      </svg>
    </button>
    <button
      v-if="!open"
      type="button"
      class="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full border border-white bg-gray-700 text-white shadow-md transition hover:bg-red-600"
      aria-label="Remove chatbot from screen"
      title="Remove chatbot"
      @click="hideChatbot"
    >
      <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
      </svg>
    </button>
  </div>
</template>

<script setup>
import { nextTick, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import api from '../../services/axios'
import { getApiBaseUrl } from '../../services/baseUrl'

const emit = defineEmits(['close'])
const GUEST_SESSION_KEY = 'eduassist_guest_session_v1'
const route = useRoute()
const open = ref(false)
const loading = ref(false)
const inputMessage = ref('')
const messages = ref([])
const conversations = ref([])
const suggestions = ref([])
const assistantName = ref('EduAssist')
const messageContainer = ref(null)
const activeConversationId = ref(null)
const historyVisible = ref(false)
const errorMessage = ref('')
const streamingText = ref('')
const actionSubmitting = ref('')
const leadSubmitting = ref(false)
const leadMessage = ref('')
const leadForm = reactive({ full_name: '', email: '', marketing_consent: false })
let guestSession = ''

function hideChatbot() {
  emit('close')
}

const greeting = {
  role: 'assistant',
  localId: 'welcome',
  content: 'Hi, I can help with admissions, courses, fees, bootcamps, and your enrolled learning. How can I help today?'
}

function requestHeaders(json = true) {
  const headers = {}
  if (json) headers['Content-Type'] = 'application/json'
  if (guestSession) headers['X-Chatbot-Guest-Session'] = guestSession
  const token = localStorage.getItem('token') || sessionStorage.getItem('token')
  if (token && token !== 'null' && token !== 'undefined') headers.Authorization = `Bearer ${token}`
  return headers
}

function pageContext() {
  if (route.path === '/bootcamp') return 'bootcamp'
  if (route.path === '/courses') return 'course_catalog'
  return undefined
}

async function loadBootstrap() {
  const { data } = await api.get('/api/chatbot/bootstrap', {
    params: { page: pageContext() },
    headers: guestSession ? { 'X-Chatbot-Guest-Session': guestSession } : {}
  })
  assistantName.value = data?.assistant_name || 'EduAssist'
  suggestions.value = Array.isArray(data?.suggestions) ? data.suggestions : []
  if (data?.guest_session) {
    guestSession = data.guest_session
    localStorage.setItem(GUEST_SESSION_KEY, guestSession)
  }
  if (!messages.value.length) messages.value = [{ ...greeting }]
}

async function loadConversations() {
  const { data } = await api.get('/api/chatbot/conversations', {
    headers: requestHeaders(false)
  })
  conversations.value = Array.isArray(data?.conversations) ? data.conversations : []
}

async function openConversation(id) {
  errorMessage.value = ''
  try {
    const { data } = await api.get(`/api/chatbot/conversations/${id}`, {
      headers: requestHeaders(false)
    })
    activeConversationId.value = data.id
    messages.value = (data.messages || []).map((item) => ({
      ...item,
      localId: `message-${item.id}`
    }))
    if (!messages.value.length) messages.value = [{ ...greeting }]
    historyVisible.value = false
    await scrollToBottom()
  } catch (error) {
    errorMessage.value = error.response?.data?.error || 'Could not load this conversation.'
  }
}

async function deleteConversation(id) {
  try {
    await api.delete(`/api/chatbot/conversations/${id}`, {
      headers: requestHeaders(false)
    })
    conversations.value = conversations.value.filter((item) => item.id !== id)
    if (activeConversationId.value === id) newConversation()
  } catch (error) {
    errorMessage.value = error.response?.data?.error || 'Could not delete this conversation.'
  }
}

function newConversation() {
  activeConversationId.value = null
  messages.value = [{ ...greeting }]
  historyVisible.value = false
  errorMessage.value = ''
  leadMessage.value = ''
  leadForm.full_name = ''
  leadForm.email = ''
  leadForm.marketing_consent = false
}

async function toggleHistory() {
  historyVisible.value = !historyVisible.value
  if (historyVisible.value) {
    try {
      await loadConversations()
    } catch (error) {
      errorMessage.value = error.response?.data?.error || 'Could not load chat history.'
    }
  }
}

async function scrollToBottom() {
  await nextTick()
  if (messageContainer.value) messageContainer.value.scrollTop = messageContainer.value.scrollHeight
}

async function streamMessage(messageText) {
  const response = await fetch(`${getApiBaseUrl()}/api/chatbot/message/stream`, {
    method: 'POST',
    headers: requestHeaders(),
    body: JSON.stringify({
      message: messageText,
      conversation_id: activeConversationId.value,
      page_context: pageContext()
    })
  })
  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.error || 'Unable to send your message.')
  }
  if (response.headers.get('content-type')?.includes('application/json')) {
    return response.json()
  }
  if (!response.body) throw new Error('Streaming is unavailable in this browser.')

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let finalResponse = null
  while (true) {
    const { value, done } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })
    const events = buffer.split('\n\n')
    buffer = events.pop() || ''
    for (const event of events) {
      const line = event.split('\n').find((entry) => entry.startsWith('data: '))
      if (!line) continue
      const data = JSON.parse(line.slice(6))
      if (data.type === 'delta') streamingText.value += data.content || ''
      if (data.type === 'done') finalResponse = data.response
    }
  }
  if (!finalResponse) throw new Error('The assistant stream ended before a response was saved.')
  if (finalResponse.conversation_id) activeConversationId.value = finalResponse.conversation_id
  return finalResponse
}

async function sendMessage(text) {
  const messageText = String(text || '').trim()
  if (!messageText || loading.value) return
  messages.value.push({ role: 'user', content: messageText, localId: `user-${Date.now()}` })
  inputMessage.value = ''
  loading.value = true
  errorMessage.value = ''
  streamingText.value = ''
  await scrollToBottom()
  try {
    const response = await streamMessage(messageText)
    messages.value.push({
      ...response,
      role: 'assistant',
      localId: `assistant-${response.message_id || Date.now()}`,
      content: response.answer || '',
      components: response.components || [],
      sources: response.sources || []
    })
    await loadConversations()
  } catch (error) {
    errorMessage.value = error.message || 'I am unable to answer right now. Please try again.'
  } finally {
    loading.value = false
    streamingText.value = ''
    await scrollToBottom()
  }
}

function submitInput() {
  sendMessage(inputMessage.value)
}

async function sendFeedback(item, rating) {
  try {
    await api.post('/api/chatbot/feedback', {
      message_id: item.message_id || item.id,
      rating
    }, { headers: requestHeaders() })
    item.feedback = { rating }
  } catch (error) {
    errorMessage.value = error.response?.data?.error || 'Could not save your feedback.'
  }
}

async function trackCardClick(type, card) {
  if (!activeConversationId.value) return
  const event_type = type === 'bootcamp_cards' ? 'bootcamp_cta_click' : 'course_card_click'
  try {
    await api.post('/api/chatbot/events', {
      conversation_id: activeConversationId.value,
      event_type,
      metadata: { resource_id: card.id }
    }, { headers: requestHeaders() })
  } catch (error) {
    errorMessage.value = error.response?.data?.error || 'Could not track this action.'
  }
}

async function submitLead() {
  if (!activeConversationId.value) return
  leadSubmitting.value = true
  leadMessage.value = ''
  try {
    const { data } = await api.post('/api/chatbot/leads', {
      ...leadForm,
      conversation_id: activeConversationId.value
    }, { headers: requestHeaders() })
    leadMessage.value = data.message || 'Thanks. Your details were submitted.'
  } catch (error) {
    leadMessage.value = error.response?.data?.error || 'Could not submit your details.'
  } finally {
    leadSubmitting.value = false
  }
}

async function confirmSupportAction(item, component) {
  if (!activeConversationId.value) return
  actionSubmitting.value = component.action_id
  try {
    const { data } = await api.post(
      `/api/chatbot/conversations/${activeConversationId.value}/actions/confirm`,
      { action_id: component.action_id, confirmed: true },
      { headers: requestHeaders() }
    )
    item.components = []
    messages.value.push({
      role: 'assistant',
      id: data.message_id,
      message_id: data.message_id,
      localId: `ticket-${data.message_id}`,
      content: data.answer,
      sources: []
    })
    await scrollToBottom()
  } catch (error) {
    errorMessage.value = error.response?.data?.error || 'Could not create the support ticket.'
  } finally {
    actionSubmitting.value = ''
  }
}

async function cancelSupportAction(item, component) {
  if (!activeConversationId.value) return
  actionSubmitting.value = component.action_id
  try {
    await api.post(
      `/api/chatbot/conversations/${activeConversationId.value}/actions/confirm`,
      { action_id: component.action_id, confirmed: false },
      { headers: requestHeaders() }
    )
    item.components = []
    messages.value.push({
      role: 'assistant',
      localId: `cancel-${Date.now()}`,
      content: 'The support-ticket request was cancelled.'
    })
  } catch (error) {
    errorMessage.value = error.response?.data?.error || 'Could not cancel this action.'
  } finally {
    actionSubmitting.value = ''
  }
}

async function toggleWidget() {
  open.value = !open.value
  if (!open.value) return
  try {
    guestSession = localStorage.getItem(GUEST_SESSION_KEY) || ''
    await loadBootstrap()
    await loadConversations()
    await scrollToBottom()
  } catch (error) {
    errorMessage.value = error.response?.data?.error || 'Could not connect to EduAssist.'
    if (!messages.value.length) messages.value = [{ ...greeting }]
  }
}
</script>

<style scoped>
.chat-fade-enter-active,
.chat-fade-leave-active {
  transition: all 0.18s ease;
}

.chat-fade-enter-from,
.chat-fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

.chat-launcher {
  animation: chatbot-glow 2.2s ease-in-out infinite;
}

@keyframes chatbot-glow {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(34, 211, 238, 0.25), 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  }

  50% {
    box-shadow: 0 0 0 10px rgba(34, 211, 238, 0), 0 0 26px 8px rgba(34, 211, 238, 0.55);
  }
}

@media (prefers-reduced-motion: reduce) {
  .chat-launcher {
    animation: none;
  }
}
</style>
