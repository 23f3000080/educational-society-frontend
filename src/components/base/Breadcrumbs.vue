<template>
  <nav v-if="items.length > 1" class="mx-auto max-w-7xl px-4 py-3 text-sm text-slate-500 sm:px-6 lg:px-8" aria-label="Breadcrumb">
    <ol class="flex flex-wrap items-center gap-2">
      <li v-for="(item, index) in items" :key="item.path">
        <span v-if="index" class="mr-2" aria-hidden="true">/</span>
        <router-link v-if="index < items.length - 1" :to="item.path" class="hover:text-cyan-700">
          {{ item.name }}
        </router-link>
        <span v-else aria-current="page" class="font-semibold text-slate-700 dark:text-slate-200">{{ item.name }}</span>
      </li>
    </ol>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const labels = {
  about: 'About Us',
  contact: 'Contact Us',
  courses: 'Courses',
  'python-course': 'Python Programming',
  'web-development-bootcamp': 'Web Development Bootcamp',
  'sql-course': 'SQL Programming',
  'numpy-course': 'NumPy',
  'deep-learning-course': 'Deep Learning',
}
const items = computed(() => {
  const parts = route.path.split('/').filter(Boolean)
  return [
    { name: 'Home', path: '/' },
    ...parts.map((part, index) => ({
      name: labels[part] || part.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()),
      path: `/${parts.slice(0, index + 1).join('/')}`,
    })),
  ]
})
</script>
