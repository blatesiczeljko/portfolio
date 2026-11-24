<script setup>
import { ref, onMounted } from 'vue'
import { getPage } from '@/services/wp'

const page = ref(null)
const loading = ref(true)

onMounted(async () => {
  try {
    page.value = await getPage('about')
  } catch {
    page.value = null
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <p v-if="loading">Loading...</p>
  <p v-else-if="!page">Page not found.</p>
  <article v-else>
    <h1 v-html="page.title.rendered"></h1>
    <div v-html="page.content.rendered"></div>
  </article>
</template>