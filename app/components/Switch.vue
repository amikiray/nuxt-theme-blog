<script setup lang="ts">
import type { SurroundItem } from '~/utils/blog'

defineProps<{
  prev?: SurroundItem | null
  next?: SurroundItem | null
}>()
</script>

<template>
  <nav
    v-if="prev || next"
    aria-label="Article navigation"
    class="mt-10 grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2"
  >
    <div class="min-w-0">
      <NuxtLink
        v-if="prev"
        :to="prev.path"
        class="switch-card group block rounded-lg border border-slate-200 bg-white/70 p-4 transition-[border-color,background-color,box-shadow] duration-200 ease-out hover:border-link/65 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
      >
        <span class="inline-flex items-center gap-1 text-xs font-medium text-muted">
          <span class="transition-transform duration-200 ease-out group-hover:-translate-x-0.5 motion-reduce:transform-none" aria-hidden="true">←</span>
          <span>Newer</span>
        </span>
        <span class="mt-1 line-clamp-2 block font-semibold text-ink transition-colors duration-200 ease-out group-hover:text-link">
          {{ prev.title }}
        </span>
      </NuxtLink>
    </div>

    <div class="min-w-0 sm:text-right">
      <NuxtLink
        v-if="next"
        :to="next.path"
        class="switch-card group block rounded-lg border border-slate-200 bg-white/70 p-4 transition-[border-color,background-color,box-shadow] duration-200 ease-out hover:border-link/65 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
      >
        <span class="inline-flex items-center gap-1 text-xs font-medium text-muted">
          <span>Older</span>
          <span class="transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transform-none" aria-hidden="true">→</span>
        </span>
        <span class="mt-1 line-clamp-2 block font-semibold text-ink transition-colors duration-200 ease-out group-hover:text-link">
          {{ next.title }}
        </span>
      </NuxtLink>
    </div>
  </nav>
</template>

<style scoped>
.switch-card:hover,
.switch-card:focus-visible {
  box-shadow:
    0 1px 2px color-mix(in srgb, var(--color-accent) 6%, transparent),
    0 8px 18px -8px color-mix(in srgb, var(--color-link) 28%, transparent);
}
</style>
