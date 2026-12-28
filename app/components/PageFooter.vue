<script setup lang="ts">
const { blog } = useAppConfig()

const pawSteps = [
  { rotate: -24, offset: 'translate-y-2' },
  { rotate: 16, offset: '-translate-y-2' },
  { rotate: -18, offset: 'translate-y-1.5' },
  { rotate: 20, offset: '-translate-y-1.5' },
] as const
</script>

<template>
  <footer class="relative overflow-hidden px-4 py-10 text-center text-sm text-link md:text-base">
    <!-- Decorative stepping cat paw prints behind footer text -->
    <div
      class="pointer-events-none absolute inset-0 z-0 flex items-center justify-center gap-6 select-none sm:gap-10"
      aria-hidden="true"
    >
      <CatPaw
        v-for="(step, idx) in pawSteps"
        :key="idx"
        class="h-12 w-12 text-surface sm:h-16 sm:w-16"
        :class="step.offset"
        :style="{ transform: `rotate(${step.rotate}deg)` }"
      />
    </div>

    <div class="relative z-10">
      <p class="m-0">
        {{ blog.copyright }}
        <NuxtLink
          to="/"
          class="font-semibold underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-200 ease-out hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
        >
          {{ blog.siteName }}
        </NuxtLink>
      </p>
      <p class="m-0 mt-1">
        <span>
          Built with ♫ &amp;
          <a
            href="https://nuxt.com/"
            target="_blank"
            rel="noopener noreferrer"
            class="font-semibold underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-200 ease-out hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
          >
            Nuxt
          </a>.
        </span>
        <span class="block sm:ml-1 sm:inline">
          Designed by
          <a
            :href="blog.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="font-semibold underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-200 ease-out hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
          >
            {{ blog.author }}
          </a>.
        </span>
      </p>
    </div>
  </footer>
</template>
