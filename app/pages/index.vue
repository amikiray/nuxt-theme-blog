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
    <div class="cat-face-anchor flex flex-col items-center">
      <NuxtLink
        to="/blog"
        aria-label="Enter blog"
        class="cat-face relative inline-flex items-center justify-center rounded-3xl px-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link sm:px-10"
      >
        <!-- Soft warm aura revealed gently on hover -->
        <span class="cat-aura pointer-events-none absolute inset-0 rounded-full" aria-hidden="true" />

        <!-- Round crescent-eyed cat face with connected ω mouth and soft pink muzzle -->
        <svg
          class="cat-face-svg relative z-10 block overflow-visible"
          viewBox="0 0 260 192"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <filter id="cat-face-muzzle-blur" x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="8.5" />
            </filter>
            <clipPath id="cat-face-eye-left">
              <circle cx="63" cy="58" r="37.5" />
            </clipPath>
            <clipPath id="cat-face-eye-right">
              <circle cx="197" cy="58" r="37.5" />
            </clipPath>
          </defs>

          <!-- Soft airbrushed Siamese-style muzzle blush bridging between eyes and under ω -->
          <path
            class="cat-muzzle"
            d="M 105 70 C 107 45, 153 45, 155 70 C 157 95, 187 99, 191 122 C 195 147, 166 164, 130 164 C 94 164, 65 147, 69 122 C 73 99, 103 95, 105 70 Z"
            filter="url(#cat-face-muzzle-blur)"
          />

          <g class="cat-lineart">
            <!-- Left eye: white interior + clipped dark pupil + outer rim on top to prevent hairline seams -->
            <circle cx="63" cy="58" r="37.5" fill="#ffffff" />
            <g clip-path="url(#cat-face-eye-left)">
              <circle class="cat-pupil" cx="71.6" cy="51.4" r="35.3" fill="currentColor" />
            </g>
            <circle cx="63" cy="58" r="42.25" stroke="currentColor" stroke-width="10.5" />

            <!-- Right eye (horizontal mirror) -->
            <circle cx="197" cy="58" r="37.5" fill="#ffffff" />
            <g clip-path="url(#cat-face-eye-right)">
              <circle class="cat-pupil" cx="188.4" cy="51.4" r="35.3" fill="currentColor" />
            </g>
            <circle cx="197" cy="58" r="42.25" stroke="currentColor" stroke-width="10.5" />

            <!-- Connected plump ω mouth joining the lower-inner rim of both eyes -->
            <path
              d="M 86 96 C 78 113, 89 132, 108 132 C 120 132, 127.5 123, 130 111.5 C 132.5 123, 140 132, 152 132 C 171 132, 182 113, 174 96"
              stroke="currentColor"
              stroke-width="10.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </g>
        </svg>
      </NuxtLink>
    </div>
  </main>
</template>

<style scoped>
.cat-face-anchor {
  --face-w: calc(var(--cat-mouth-width) * 2.85);
  --face-pad-top: 1rem;
  /* Visual bottom of the ω stroke sits at y = 137.1 in the 260×192 viewBox */
  --face-mouth-bottom-in-svg: calc(var(--face-w) * 137.1 / 260);
  /* Match visual bottom of CatOmega's ω stroke (y = 47.75 / 52) below Face on /blog */
  --blog-mouth-bottom: calc(
    var(--cat-face-height) + var(--cat-mouth-gap) + 0.25rem + var(--cat-mouth-height) * 47.75 / 52
  );
  padding-top: max(0px, calc(var(--blog-mouth-bottom) - var(--face-mouth-bottom-in-svg) - var(--face-pad-top)));
}

.cat-face {
  --ease-silk: cubic-bezier(0.22, 1, 0.36, 1);
  padding-top: var(--face-pad-top);
  padding-bottom: 0.25rem;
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

.cat-face-svg {
  width: var(--face-w);
  height: auto;
  aspect-ratio: 260 / 192;
  transform-origin: center 55%;
  transition:
    transform 0.42s var(--ease-silk),
    filter 0.42s var(--ease-silk);
}

.cat-face:hover .cat-face-svg,
.cat-face:focus-visible .cat-face-svg {
  transform: translateY(-2px) scale(1.03);
  filter: drop-shadow(0 4px 12px color-mix(in srgb, var(--color-link) 22%, transparent));
}

.cat-lineart {
  color: var(--color-ink);
}

.cat-muzzle {
  fill: var(--color-surface-ear-tip, #ffb6b6);
  opacity: 0.56;
  transition: opacity 0.42s var(--ease-silk);
}

.cat-face:hover .cat-muzzle,
.cat-face:focus-visible .cat-muzzle {
  opacity: 0.72;
}

.cat-pupil {
  transition: transform 0.42s var(--ease-silk);
}

/* Subtle upward gaze on hover to brighten the white lower crescent */
.cat-face:hover .cat-pupil,
.cat-face:focus-visible .cat-pupil {
  transform: translateY(-2.2px);
}

@media (prefers-reduced-motion: reduce) {
  .cat-face,
  .cat-aura,
  .cat-face-svg,
  .cat-muzzle,
  .cat-pupil {
    transition: none;
  }

  .cat-aura,
  .cat-face:active,
  .cat-face:hover .cat-aura,
  .cat-face:focus-visible .cat-aura,
  .cat-face:hover .cat-face-svg,
  .cat-face:focus-visible .cat-face-svg,
  .cat-face:hover .cat-pupil,
  .cat-face:focus-visible .cat-pupil {
    transform: none;
    filter: none;
  }
}
</style>
