<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="sticky top-0 z-10 border-b border-line bg-card/80 backdrop-blur">
    <nav class="mx-auto flex max-w-5xl items-center gap-8 px-6 py-4 font-display text-body">
      <RouterLink to="/" exact-active-class="font-semibold text-ink" class="hover:text-brand">
        Projects
      </RouterLink>
      <RouterLink to="/about" exact-active-class="font-semibold text-ink" class="hover:text-brand">
        About
      </RouterLink>
    </nav>
  </header>
  <main class="mx-auto max-w-5xl px-6 py-12">
    <RouterView />
  </main>
</template>