<template>
  <main class="bootcamp-admin">
    <header class="admin-head">
      <div><span>Education events</span><h1>Bootcamp Management</h1></div>
      <button type="button" @click="openCreate">Create Bootcamp</button>
    </header>

    <section class="toolbar">
      <label>Bootcamp
        <select v-model="selectedId" @change="loadSelected">
          <option v-for="item in bootcamps" :key="item.id" :value="item.id">{{ item.title }}</option>
        </select>
      </label>
      <button type="button" @click="openEdit">Bootcamp Settings</button>
      <button type="button" @click="exportCsv">Export CSV</button>
    </section>

    <section v-if="selectedBootcamp" class="registration-schedule">
      <div>
        <span>Registration status</span>
        <strong :class="`status-${registrationStatus.toLowerCase()}`">{{ registrationStatus }}</strong>
      </div>
      <div>
        <span>Opens</span>
        <strong>{{ formatDateTime(selectedBootcamp.registration_start_date) }}</strong>
      </div>
      <div>
        <span>Closes</span>
        <strong>{{ formatDateTime(selectedBootcamp.registration_end_date) }}</strong>
      </div>
    </section>

    <section v-if="analytics" class="kpis">
      <article v-for="item in kpiItems" :key="item.label"><span>{{ item.label }}</span><strong>{{ item.value ?? '—' }}</strong></article>
    </section>

    <section v-if="analytics" class="analytics-grid">
      <article><h2>Daily registration trends</h2><div class="bars"><i v-for="item in analytics.daily_registrations" :key="item.date" :style="{height: barHeight(item.count)}" :title="`${item.date}: ${item.count}`"></i></div></article>
      <article><h2>Registration sources</h2><Distribution :items="analytics.sources" /></article>
      <article><h2>Education levels</h2><Distribution :items="analytics.education_levels" /></article>
      <article><h2>Course interests</h2><Distribution :items="analytics.interests" /></article>
    </section>

    <section class="student-table">
      <div class="table-tools">
        <input v-model="search" @input="debouncedLoad" placeholder="Search name, email, phone or ID" />
        <select v-model="education" @change="loadRegistrations"><option value="">All education levels</option><option v-for="level in educationOptions" :key="level">{{ level }}</option></select>
        <select v-model="status" @change="loadRegistrations"><option value="">All statuses</option><option>confirmed</option><option>pending</option><option>cancelled</option><option>completed</option></select>
        <select v-model="attendance" @change="loadRegistrations"><option value="">All attendance</option><option>not_attended</option><option>attended</option><option>absent</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Registration ID</th><th>Student Name</th><th>Email</th><th>WhatsApp</th><th>Education</th><th>Interest</th><th>Source</th><th>Registered</th><th>Registration</th><th>Attendance</th><th>Actions</th></tr></thead>
          <tbody>
            <tr v-for="row in registrations" :key="row.id">
              <td>{{ row.registration_number }}</td><td>{{ row.full_name }}</td><td>{{ row.email }}</td><td>{{ row.phone }}</td><td>{{ row.education_level }}</td><td>{{ row.interested_area || '—' }}</td><td>{{ row.referral_source || '—' }}</td><td>{{ formatDate(row.created_at) }}</td><td>{{ row.registration_status }}</td><td>{{ row.attendance_status }}</td>
              <td><button type="button" @click="openDetails(row)">Details</button><button type="button" @click="resend(row)">Resend Email</button></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="pagination"><button :disabled="page<=1" @click="page--;loadRegistrations()">Previous</button><span>Page {{ pagination.page || 1 }} of {{ pagination.pages || 1 }}</span><button :disabled="page>=pagination.pages" @click="page++;loadRegistrations()">Next</button></div>
    </section>

    <div v-if="showSettings" class="modal-backdrop" @click.self="showSettings=false">
      <form class="modal" @submit.prevent="saveBootcamp">
        <h2>{{ editMode ? 'Bootcamp Settings' : 'Create Bootcamp' }}</h2>
        <div class="form-grid">
          <label>Title<input v-model="settings.title" required /></label>
          <label>Slug<input v-model="settings.slug" :disabled="editMode" /></label>
          <label>Start Date<input v-model="settings.start_date" type="date" /></label>
          <label>End Date<input v-model="settings.end_date" type="date" /></label>
          <label>Registration Opens<input v-model="settings.registration_start_date" type="datetime-local" /></label>
          <label>Registration Deadline<input v-model="settings.registration_end_date" type="datetime-local" /></label>
          <label>Maximum Participants<input v-model.number="settings.max_participants" type="number" min="1" /></label>
          <label>Meeting Link<input v-model="settings.meeting_link" /></label>
          <label>WhatsApp Community Link<input v-model="settings.whatsapp_group_link" /></label>
        </div>
        <label>Description<textarea v-model="settings.description" rows="3"></textarea></label>
        <label>Curriculum (one title per line)<textarea v-model="curriculumText" rows="5"></textarea></label>
        <label class="check"><input type="checkbox" v-model="settings.certificate_enabled" /> Certificate enabled</label>
        <label class="check"><input type="checkbox" v-model="settings.registration_open" /> Registration Open</label>
        <label class="check"><input type="checkbox" v-model="settings.is_active" /> Publish bootcamp</label>
        <p v-if="saveError" class="error">{{ saveError }}</p>
        <div class="modal-actions"><button type="button" @click="showSettings=false">Cancel</button><button type="submit">Save Bootcamp</button></div>
      </form>
    </div>

    <div v-if="selectedRegistration" class="modal-backdrop" @click.self="selectedRegistration=null">
      <div class="modal details-modal">
        <h2>{{ selectedRegistration.full_name }}</h2>
        <p><strong>ID:</strong> {{ selectedRegistration.registration_number }}</p>
        <p><strong>Email:</strong> {{ selectedRegistration.email }}</p>
        <p><strong>WhatsApp:</strong> {{ selectedRegistration.phone }}</p>
        <label>Registration Status<select v-model="selectedRegistration.registration_status" @change="updateStatus"><option>confirmed</option><option>pending</option><option>cancelled</option><option>completed</option></select></label>
        <label>Attendance Status<select v-model="selectedRegistration.attendance_status" @change="updateStatus"><option>not_attended</option><option>attended</option><option>absent</option></select></label>
        <p v-if="selectedRegistration.motivation"><strong>Motivation:</strong> {{ selectedRegistration.motivation }}</p>
        <div class="modal-actions"><button type="button" @click="openWhatsApp">WhatsApp Student</button><button type="button" @click="selectedRegistration=null">Close</button></div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { computed, defineComponent, h, onMounted, ref } from 'vue'
import api from '../../services/axios'

const Distribution = defineComponent({
  props:{items:{type:Array,default:()=>[]}},
  setup(props){ return () => h('div',{class:'distribution'},props.items.map(item=>h('div',null,[h('span',item.name),h('b',String(item.count))]))) }
})

const bootcamps = ref([])
const selectedId = ref(null)
const analytics = ref(null)
const registrations = ref([])
const pagination = ref({})
const page = ref(1)
const search = ref('')
const education = ref('')
const status = ref('')
const attendance = ref('')
const selectedRegistration = ref(null)
const showSettings = ref(false)
const editMode = ref(false)
const saveError = ref('')
const curriculumText = ref('')
const settings = ref({})
const educationOptions = ['School Student','Diploma Student','Undergraduate Student','Postgraduate Student','Graduate','Working Professional','Other']
let debounceTimer

const selectedBootcamp = computed(() => bootcamps.value.find(item => item.id === selectedId.value) || null)
const registrationStatus = computed(() => {
  const bootcamp = selectedBootcamp.value
  if (!bootcamp?.registration_open) return 'Closed'

  const now = Date.now()
  const opensAt = bootcamp.registration_start_date ? new Date(bootcamp.registration_start_date).getTime() : null
  const closesAt = bootcamp.registration_end_date ? new Date(bootcamp.registration_end_date).getTime() : null

  if (opensAt && now < opensAt) return 'Scheduled'
  if (closesAt && now > closesAt) return 'Closed'
  return 'Open'
})
const kpiItems = computed(() => [
  {label:'Total Registrations',value:analytics.value?.kpis.total_registrations},
  {label:"Today's Registrations",value:analytics.value?.kpis.today_registrations},
  {label:'Confirmed Students',value:analytics.value?.kpis.confirmed_students},
  {label:'Attended Students',value:analytics.value?.kpis.attended_students},
  {label:'Completed Students',value:analytics.value?.kpis.completed_students},
  {label:'Registration Capacity',value:analytics.value?.kpis.registration_capacity || 'Unlimited'},
  {label:'Marketing Opt-ins',value:analytics.value?.kpis.marketing_opt_ins},
])

onMounted(loadBootcamps)
async function loadBootcamps(){
  try{
    const {data}=await api.get('/api/admin/bootcamps')
    bootcamps.value=data.bootcamps
    if(!selectedId.value && bootcamps.value.length) selectedId.value=bootcamps.value[0].id
    if(selectedId.value) await loadSelected()
  }catch(error){ bootcamps.value=[] }
}
async function loadSelected(){
  if(!selectedId.value)return
  await Promise.all([loadRegistrations(),loadAnalytics()])
}
async function loadAnalytics(){
  const {data}=await api.get(`/api/admin/bootcamps/${selectedId.value}/analytics`)
  analytics.value=data
}
async function loadRegistrations(){
  if(!selectedId.value)return
  const params={page:page.value,per_page:20,search:search.value,education:education.value,status:status.value,attendance:attendance.value}
  const {data}=await api.get(`/api/admin/bootcamps/${selectedId.value}/registrations`,{params})
  registrations.value=data.registrations
  pagination.value=data.pagination
}
function debouncedLoad(){clearTimeout(debounceTimer);debounceTimer=setTimeout(()=>{page.value=1;loadRegistrations()},350)}
function barHeight(count){const max=Math.max(...(analytics.value?.daily_registrations||[]).map(item=>item.count),1);return `${Math.max(12,(count/max)*130)}px`}
function formatDate(value){if(!value)return '—';return new Date(value).toLocaleDateString('en-IN')}
function formatDateTime(value){
  if(!value)return 'Not set'
  const date=new Date(value)
  return Number.isNaN(date.getTime())?'Not set':date.toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})
}
function toLocalDateTimeInput(value){
  if(!value)return ''
  const date=new Date(value)
  if(Number.isNaN(date.getTime()))return ''
  const localDate=new Date(date.getTime()-date.getTimezoneOffset()*60000)
  return localDate.toISOString().slice(0,16)
}
function toUtcIso(value){
  if(!value)return null
  const date=new Date(value)
  return Number.isNaN(date.getTime())?null:date.toISOString()
}
function openEdit(){
  const bootcamp=bootcamps.value.find(item=>item.id===selectedId.value)||{}
  settings.value={
    ...bootcamp,
    registration_start_date:toLocalDateTimeInput(bootcamp.registration_start_date),
    registration_end_date:toLocalDateTimeInput(bootcamp.registration_end_date),
  }
  curriculumText.value=(bootcamp.curriculum||[]).map((item,index)=>typeof item==='string'?item:`${item.title||item}`).join('\n')
  editMode.value=true;saveError.value='';showSettings.value=true
}
function openCreate(){
  settings.value={title:'',slug:'',description:'',start_date:'',end_date:'',registration_start_date:'',registration_end_date:'',max_participants:null,meeting_link:'',whatsapp_group_link:'',certificate_enabled:true,registration_open:true,is_active:true}
  curriculumText.value='';editMode.value=false;showSettings.value=true
}
async function saveBootcamp(){
  saveError.value=''
  settings.value.curriculum=curriculumText.value.split('\n').map((title,index)=>({day:index+1,title:title.trim()})).filter(item=>item.title)
  const payload={
    ...settings.value,
    registration_start_date:toUtcIso(settings.value.registration_start_date),
    registration_end_date:toUtcIso(settings.value.registration_end_date),
  }
  try{
    if(editMode.value) await api.put(`/api/admin/bootcamps/${selectedId.value}`,payload)
    else {const {data}=await api.post('/api/admin/bootcamps',payload);selectedId.value=data.bootcamp.id}
    showSettings.value=false
    await loadBootcamps()
  }catch(error){saveError.value=error.response?.data?.error||'Unable to save bootcamp'}
}
async function exportCsv(){
  const response=await api.get(`/api/admin/bootcamps/${selectedId.value}/registrations/export`,{responseType:'blob'})
  const url=URL.createObjectURL(response.data);const link=document.createElement('a');link.href=url;link.download='bootcamp-registrations.csv';link.click();URL.revokeObjectURL(url)
}
function openDetails(row){selectedRegistration.value={...row}}
async function updateStatus(){
  await api.patch(`/api/admin/bootcamp-registrations/${selectedRegistration.value.id}/status`,{registration_status:selectedRegistration.value.registration_status,attendance_status:selectedRegistration.value.attendance_status})
  await loadSelected()
}
async function resend(row){
  try{await api.post(`/api/admin/bootcamp-registrations/${row.id}/resend-email`);await loadRegistrations()}catch(error){alert(error.response?.data?.error||'Unable to send email')}
}
function openWhatsApp(){
  const phone=(selectedRegistration.value.phone||'').replace(/\D/g,'')
  window.open(`https://wa.me/${phone}`,'_blank','noopener')
}
</script>

<style scoped>
.bootcamp-admin{min-height:100vh;padding:28px;background:#f4f7fb;color:#172033}.admin-head,.toolbar,.table-tools,.pagination,.modal-actions{display:flex;align-items:center;justify-content:space-between;gap:12px}.admin-head span{color:#2563eb;text-transform:uppercase;font-size:12px;font-weight:900}.admin-head h1{margin:4px 0}.admin-head button,.toolbar button,.modal-actions button,.table-wrap button,.pagination button{border:0;border-radius:9px;background:#2563eb;color:white;padding:10px 14px;font-weight:800}.toolbar{justify-content:flex-start;margin:24px 0}.toolbar label{display:flex;align-items:center;gap:10px}.toolbar select,.table-tools select,.table-tools input,.modal input,.modal select,.modal textarea{border:1px solid #cbd5e1;border-radius:9px;padding:10px;background:white;color:#172033}.registration-schedule{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:-8px 0 18px}.registration-schedule>div{display:flex;flex-direction:column;gap:6px;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px 16px;min-width:0}.registration-schedule span{font-size:12px;color:#64748b}.registration-schedule strong{font-size:15px;overflow-wrap:anywhere}.registration-schedule .status-open{color:#15803d}.registration-schedule .status-closed{color:#b91c1c}.registration-schedule .status-scheduled{color:#a16207}.kpis{display:grid;grid-template-columns:repeat(7,1fr);gap:10px}.kpis article{background:white;border:1px solid #e2e8f0;border-radius:12px;padding:16px}.kpis span{display:block;color:#64748b;font-size:12px}.kpis strong{display:block;font-size:24px;margin-top:8px}.analytics-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:12px;margin:16px 0}.analytics-grid article{min-height:190px;background:white;border:1px solid #e2e8f0;border-radius:12px;padding:16px}.analytics-grid h2{font-size:15px}.bars{height:150px;display:flex;align-items:flex-end;gap:6px}.bars i{flex:1;background:linear-gradient(#60a5fa,#2563eb);border-radius:5px 5px 0 0}.distribution{display:grid;gap:8px}.distribution div{display:flex;justify-content:space-between;border-bottom:1px solid #edf2f7;padding:5px}.distribution span{max-width:150px;overflow:hidden;text-overflow:ellipsis}.student-table{background:white;border:1px solid #e2e8f0;border-radius:12px;padding:16px}.table-tools{justify-content:flex-start;margin-bottom:14px}.table-tools input{min-width:260px}.table-wrap{overflow:auto}.table-wrap table{width:100%;border-collapse:collapse;white-space:nowrap}.table-wrap th,.table-wrap td{border-bottom:1px solid #edf2f7;text-align:left;padding:11px 8px;font-size:12px}.table-wrap th{color:#64748b}.table-wrap button{margin:2px;background:#0f172a}.pagination{justify-content:flex-end;margin-top:12px}.pagination button:disabled{opacity:.4}.modal-backdrop{position:fixed;inset:0;z-index:1000;background:rgba(15,23,42,.68);display:grid;place-items:center;padding:16px}.modal{width:min(720px,100%);max-height:90vh;overflow:auto;background:white;border-radius:16px;padding:24px}.modal label{display:flex;flex-direction:column;gap:7px;margin:8px 0}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.modal .check{flex-direction:row;align-items:center}.modal-actions{justify-content:flex-end}.modal-actions button:first-child{background:#64748b}.details-modal{width:min(520px,100)}.details-modal label{display:flex}.error{color:#dc2626}@media(max-width:1200px){.kpis{grid-template-columns:repeat(4,1fr)}.analytics-grid{grid-template-columns:1fr 1fr}}@media(max-width:700px){.bootcamp-admin{padding:16px}.kpis{grid-template-columns:1fr 1fr}.analytics-grid{grid-template-columns:1fr}.registration-schedule{grid-template-columns:1fr}.table-tools{flex-wrap:wrap}.table-tools input{min-width:100%}.form-grid{grid-template-columns:1fr}.toolbar{flex-wrap:wrap}}
</style>
