<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const { blog } = useAppConfig()

const statusCode = computed(() => props.error?.statusCode || 500)
const statusText = computed(() => {
  if (statusCode.value === 404) {
    return 'Page not found.'
  }
  return props.error?.statusMessage || 'Something went wrong.'
})

useHead({
  title: () => `${statusCode.value} · ${blog.title}`,
})

function handleReturn(target = '/') {
  clearError({ redirect: target })
}
</script>

<template>
  <CatShell>
    <main class="flex min-h-[24rem] flex-col items-center justify-center px-4 py-16 text-center">
      <p class="font-mono text-6xl font-extrabold text-link sm:text-7xl">
        {{ statusCode }}
      </p>
      <h1 class="mt-4 text-2xl font-bold text-ink">
        {{ statusText }}
      </h1>
      <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          class="cursor-pointer rounded-md bg-accent px-5 py-2 text-sm font-semibold text-white transition-colors duration-200 ease-out hover:bg-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
          @click="handleReturn('/blog')"
        >
          Back to Blog
        </button>
        <button
          type="button"
          class="cursor-pointer rounded-md border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-ink transition-colors duration-200 ease-out hover:border-link hover:text-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
          @click="handleReturn('/')"
        >
          Home
        </button>
      </div>
    </main>
  </CatShell>
</template>
