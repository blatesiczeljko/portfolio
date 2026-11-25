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
  <header>
    <nav>
      <RouterLink to="/">Projects</RouterLink>
      <RouterLink to="/about">About</RouterLink>
    </nav>
  </header>
  <main>
    <RouterView />
  </main>
</template>

<style>
body { margin: 0; font-family: system-ui, sans-serif; }
header { padding: 1rem 2rem; border-bottom: 1px solid #eee; }
nav { display: flex; gap: 1.5rem; }
nav a.router-link-exact-active { font-weight: bold; }
main { max-width: 1100px; margin: 0 auto; padding: 2rem; }
</style>