<script setup lang="ts">
const { blog } = useAppConfig()
const route = useRoute()

const isBlogRoute = computed(() => route.path === '/blog' || route.path.startsWith('/blog/'))
</script>

<template>
  <header class="header-wrapper relative z-20 mx-auto flex w-full max-w-5xl flex-row flex-nowrap items-center justify-between gap-3 px-3 py-4 sm:px-4 md:py-5">
    <div class="title-wrapper shrink-0">
      <NuxtLink
        to="/"
        :aria-label="`${blog.title} Home`"
        class="title inline-block whitespace-nowrap text-accent transition-opacity duration-200 ease-out hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link"
      >
        {{ blog.brand }}
      </NuxtLink>
    </div>

    <nav aria-label="Main navigation" class="nav-list flex shrink-0 flex-nowrap items-center">
      <NuxtLink
        to="/blog"
        aria-label="Blog"
        :aria-current="isBlogRoute ? 'page' : undefined"
        class="nav-item whitespace-nowrap text-accent transition-colors duration-200 ease-out hover:text-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link"
        :class="{ 'is-active': isBlogRoute }"
      >
        bLOG
      </NuxtLink>
      <NuxtLink
        to="/"
        aria-label="Home"
        :aria-current="route.path === '/' ? 'page' : undefined"
        class="nav-item whitespace-nowrap text-accent transition-colors duration-200 ease-out hover:text-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link"
        :class="{ 'is-active': route.path === '/' }"
      >
        mE
      </NuxtLink>
      <a
        :href="blog.githubUrl"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        class="nav-item whitespace-nowrap text-accent transition-colors duration-200 ease-out hover:text-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link"
      >
        gIT
      </a>
    </nav>
  </header>
</template>

<style scoped>
.header-wrapper {
  font-family: var(--font-display);
}

.title {
  font-size: clamp(1.05rem, 4.8vw, 2.25rem);
  line-height: 1.25;
  padding-right: clamp(0.25rem, 1vw, 0.5rem);
  border-right: clamp(0.4rem, 1.4vw, 0.75rem) solid var(--color-link);
  animation: blink 1.4s ease-in-out infinite;
}

.nav-list {
  gap: clamp(0.5rem, 2.4vw, 1.5rem);
}

.nav-item {
  font-size: clamp(0.875rem, 3.9vw, 1.875rem);
  line-height: 1.25;
  text-decoration: none;
}

.nav-item.is-active {
  color: var(--color-link);
}

@keyframes blink {
  0%, 35% {
    border-right-color: var(--color-link);
  }
  55%, 80% {
    border-right-color: transparent;
  }
  100% {
    border-right-color: var(--color-link);
  }
}

@media (prefers-reduced-motion: reduce) {
  .title {
    animation: none;
  }
}
</style>
