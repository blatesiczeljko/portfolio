<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { getProjects, featuredImage } from '@/services/wp'
import type { WpPost } from '@/types/wordpress'

const projects = ref<WpPost[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

onMounted(async () => {
  try {
    projects.value = await getProjects()
  } catch {
    error.value = 'Projects are currently unavailable.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <section>
    <h1>Projects</h1>
    <p v-if="loading">Loading...</p>
    <p v-else-if="error">{{ error }}</p>
    <p v-else-if="!projects.length">No projects yet.</p>
    <div v-else class="grid">
      <RouterLink
        v-for="p in projects"
        :key="p.id"
        :to="`/projects/${p.slug}`"
        class="card"
      >
        <img v-if="featuredImage(p)" :src="featuredImage(p)" :alt="p.title.rendered" />
        <h2 v-html="p.title.rendered"></h2>
        <div v-html="p.excerpt.rendered"></div>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.5rem;
}
.card {
  display: block;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  color: inherit;
  text-decoration: none;
}
.card img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 4px;
}
</style>