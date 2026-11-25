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
  <article>
    <RouterLink to="/">← All projects</RouterLink>
    <p v-if="loading">Loading...</p>
    <p v-else-if="!project">Project not found.</p>
    <template v-else>
      <h1 v-html="project.title.rendered"></h1>
      <img
        v-if="featuredImage(project)"
        :src="featuredImage(project)"
        :alt="project.title.rendered"
        class="cover"
      />
      <div v-html="project.content.rendered"></div>
    </template>
  </article>
</template>

<style scoped>
.cover {
  width: 100%;
  border-radius: 8px;
  margin: 1rem 0;
}
</style>