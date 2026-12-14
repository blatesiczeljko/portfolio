<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getPage } from '@/services/wp'
import type { WpPage } from '@/types/wordpress'

const page = ref<WpPage | null>(null)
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
  <article v-else class="mx-auto max-w-3xl">
    <h1 class="text-4xl font-bold sm:text-5xl" v-html="page.title.rendered"></h1>
    <div
        class="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-ink prose-a:text-brand"
        v-html="page.content.rendered"
    ></div>
  </article>
</template>