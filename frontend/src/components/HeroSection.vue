<script setup lang="ts">
import { computed } from 'vue'
import type { HomeFields } from '@/types/wordpress'
import { acfSrcset } from '@/services/wp'

const props = defineProps<{ home: HomeFields }>()

const photo = computed(() => props.home.hero_photo || null)
const photoSrc = computed(() => {
  const p = photo.value
  if (!p) return ''
  const medium = p.sizes['medium_large']
  return typeof medium === 'string' ? medium : p.url
})
</script>

<template>
  <section
  class="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1fr_auto] md:gap-16 md:py-24"
>
    <div>
      <p class="font-display text-lg font-semibold text-brand">{{ home.hero_greeting }}</p>
      <h1 class="mt-2 text-4xl md:text-6xl">I'm {{ home.full_name }}</h1>
      <p class="mt-3 text-xl text-ink">{{ home.job_title }}</p>

      <h2 v-if="home.hero_intro" class="mt-10 text-sm uppercase tracking-widest text-body">
        {{ home.hero_intro }}
      </h2>
      <p class="mt-3 max-w-xl text-lg leading-relaxed">{{ home.bio }}</p>

      <ul class="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <li v-if="home.contact_location">{{ home.contact_location }}</li>
        <li v-if="home.upwork_url">
          <a
            :href="home.upwork_url"
            target="_blank"
            rel="noopener noreferrer"
            class="underline underline-offset-4 hover:text-brand"
          >
            Upwork
          </a>
        </li>
        <li v-if="home.linkedin_url">
          <a
            :href="home.linkedin_url"
            target="_blank"
            rel="noopener noreferrer"
            class="underline underline-offset-4 hover:text-brand"
          >
            LinkedIn
          </a>
        </li>
      </ul>
    </div>

    <img
      v-if="photo"
      :src="photoSrc"
      :srcset="acfSrcset(photo)"
      sizes="(min-width: 768px) 320px, 256px"
      :width="photo.width"
      :height="photo.height"
      :alt="photo.alt"
      loading="eager"
      fetchpriority="high"
      class="order-first mx-auto aspect-4/5 w-64 rounded-3xl object-cover shadow-lg ring-1 ring-line md:order-0 md:w-80"
    />
  </section>
</template>