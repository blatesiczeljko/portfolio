<script setup lang="ts">
import { getProjects, getHome, featuredImage } from '@/services/wp'
import type { WpPost, HomeFields } from '@/types/wordpress'
import HeroSection from '@/components/HeroSection.vue'
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

const home = ref<HomeFields | null>(null)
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
  const [homeRes, projectsRes] = await Promise.allSettled([getHome(), getProjects()])

  if (homeRes.status === 'fulfilled') home.value = homeRes.value
  if (projectsRes.status === 'fulfilled') projects.value = projectsRes.value
  else error.value = 'Projects are currently unavailable.'

  loading.value = false
})
</script>

<template>
  <p v-if="loading" class="py-24 text-center">Loading...</p>

  <template v-else>
    <HeroSection v-if="home" :home="home" />
    <section>
      <h2 class="mb-10 text-center text-4xl font-bold sm:text-5xl">Projects</h2>

      <p v-if="error" class="text-red-700">{{ error }}</p>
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
            <div class="mt-2 line-clamp-3 text-sm leading-relaxed" v-html="p.excerpt.rendered"></div>
          </div>
        </RouterLink>
      </div>
    </section>
  </template>
</template>