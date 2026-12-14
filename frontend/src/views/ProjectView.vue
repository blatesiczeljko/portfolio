<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { getProject, featuredImage } from '@/services/wp'
import type { WpPost } from '@/types/wordpress'

const route = useRoute()
const project = ref<WpPost | null>(null)
const loading = ref(true)

onMounted(async () => {
  try {
    project.value = await getProject(route.params.slug as string)
  } catch {
    project.value = null
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <article class="mx-auto max-w-3xl">
    <RouterLink to="/" class="text-sm font-medium text-brand hover:underline">
      ← All projects
    </RouterLink>

    <p v-if="loading" class="mt-6">Loading...</p>
    <p v-else-if="!project" class="mt-6">Project not found.</p>

    <template v-else>
      <h1 class="mt-6 text-4xl font-bold sm:text-5xl" v-html="project.title.rendered"></h1>
      <img
        v-if="featuredImage(project)"
        :src="featuredImage(project)"
        :alt="project.title.rendered"
        class="my-8 w-full rounded-2xl"
      />
      <div
        class="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-ink prose-a:text-brand"
        v-html="project.content.rendered"
      ></div>
    </template>
  </article>
</template>