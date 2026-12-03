<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { getProjects, featuredImage } from '@/services/wp'
import type { WpPost } from '@/types/wordpress'

const projects = ref<WpPost[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

const cardWidth = computed(() => {
  const n = projects.value.length
  if (n === 1) return 'w-full max-w-2xl'
  if (n === 2) return 'w-full sm:w-[calc(50%-0.75rem)]'
  return 'w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]'
})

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
    <h1 class="mb-10 text-center text-4xl font-bold sm:text-5xl">Projects</h1>

    <p v-if="loading">Loading...</p>
    <p v-else-if="error" class="text-red-700">{{ error }}</p>
    <p v-else-if="!projects.length">No projects yet.</p>

    <div v-else class="flex flex-wrap justify-center gap-6">
      <RouterLink
        v-for="p in projects"
        :key="p.id"
        :to="`/projects/${p.slug}`"
        :class="cardWidth"
        class="group block overflow-hidden rounded-2xl border border-line bg-card transition duration-200 hover:-translate-y-1 hover:shadow-lg"
      >
        <img
          v-if="featuredImage(p)"
          :src="featuredImage(p)"
          :alt="p.title.rendered"
          class="aspect-video w-full object-cover"
          loading="lazy"
        />
        <div class="p-5">
          <h2
            class="text-xl font-semibold transition-colors group-hover:text-brand"
            v-html="p.title.rendered"
          ></h2>
          <div class="mt-2 text-sm leading-relaxed" v-html="p.excerpt.rendered"></div>
        </div>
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