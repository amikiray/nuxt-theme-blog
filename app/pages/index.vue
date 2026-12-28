<script setup lang="ts">
const { blog } = useAppConfig()

useSeoMeta({
  title: '',
  description: blog.description,
  ogTitle: blog.title,
  ogDescription: blog.description,
  ogType: 'website',
})
</script>

<template>
  <main class="relative flex flex-col items-center px-4 pb-12 text-center md:pb-16">
    <h1 class="sr-only">{{ blog.title }}</h1>

    <!-- Pin the ω mouth to the exact same Y offset as CatMouth below Face on /blog -->
    <div class="cat-face-anchor flex flex-col items-center justify-end">
      <NuxtLink
        to="/blog"
        aria-label="Enter blog"
        class="cat-face relative inline-flex flex-col items-center rounded-3xl px-8 pt-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link sm:px-14"
      >
        <!-- Soft warm aura revealed gently on hover -->
        <span class="cat-aura pointer-events-none absolute inset-0 rounded-full" aria-hidden="true" />

        <!-- Eyes row (> <) -->
        <div class="cat-eyes relative z-10 flex items-center justify-center" aria-hidden="true">
          <svg
            class="cat-eye cat-eye-left"
            viewBox="0 0 64 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 10 L50 28 L12 46"
              stroke="currentColor"
              stroke-width="8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>

          <svg
            class="cat-eye cat-eye-right"
            viewBox="0 0 64 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M52 10 L14 28 L52 46"
              stroke="currentColor"
              stroke-width="8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        <!-- Signature ω cat mouth (matching CatMouth's padding and exact position on /blog) -->
        <div class="nyaa-pair relative z-10 mt-3 inline-flex items-center justify-center px-2 py-1 sm:mt-4" aria-hidden="true">
          <CatOmega class="nyaa-svg" />
        </div>
      </NuxtLink>
    </div>
  </main>
</template>

<style scoped>
.cat-face-anchor {
  --cat-face-pb: 0.75rem;
  /* Matches Face min-height + CatMouth gap + py-1 (0.5rem) + CatOmega height, plus link bottom padding */
  min-height: calc(
    var(--cat-face-height) + var(--cat-mouth-gap) + 0.5rem + var(--cat-mouth-height) + var(--cat-face-pb)
  );
}

.cat-face {
  --ease-silk: cubic-bezier(0.22, 1, 0.36, 1);
  padding-bottom: var(--cat-face-pb);
  transition: transform 0.28s var(--ease-silk);
}

.cat-face:active {
  transform: scale(0.985);
}

.cat-aura {
  background: radial-gradient(
    ellipse at center,
    color-mix(in srgb, var(--color-link) 11%, transparent) 0%,
    transparent 68%
  );
  opacity: 0;
  transform: scale(0.92);
  transition:
    opacity 0.5s var(--ease-silk),
    transform 0.5s var(--ease-silk);
}

.cat-face:hover .cat-aura,
.cat-face:focus-visible .cat-aura {
  opacity: 1;
  transform: scale(1);
}

.cat-eyes {
  gap: clamp(3rem, 12vw, 6.5rem);
  color: var(--color-accent);
}

.cat-eye {
  width: clamp(2.75rem, 9vw, 4.25rem);
  height: auto;
  transform-origin: center;
  transition: transform 0.42s var(--ease-silk);
}

/* Gentle affectionate squint when hovered, without harsh overshoot */
.cat-face:hover .cat-eye-left,
.cat-face:focus-visible .cat-eye-left {
  transform: translateY(-2px) scaleY(0.92) rotate(3deg);
}

.cat-face:hover .cat-eye-right,
.cat-face:focus-visible .cat-eye-right {
  transform: translateY(-2px) scaleY(0.92) rotate(-3deg);
}

.nyaa-svg {
  transform-origin: center top;
  transition:
    transform 0.42s var(--ease-silk),
    filter 0.42s var(--ease-silk);
}

.cat-face:hover .nyaa-svg,
.cat-face:focus-visible .nyaa-svg {
  transform: scale(1.04);
  filter: drop-shadow(0 2px 6px color-mix(in srgb, var(--color-link) 28%, transparent));
}

@media (prefers-reduced-motion: reduce) {
  .cat-face,
  .cat-aura,
  .cat-eye,
  .nyaa-svg {
    transition: none;
  }

  .cat-face:active,
  .cat-face:hover .cat-aura,
  .cat-face:focus-visible .cat-aura,
  .cat-face:hover .cat-eye-left,
  .cat-face:focus-visible .cat-eye-left,
  .cat-face:hover .cat-eye-right,
  .cat-face:focus-visible .cat-eye-right,
  .cat-face:hover .nyaa-svg,
  .cat-face:focus-visible .nyaa-svg {
    transform: none;
    filter: none;
  }
}
</style>
