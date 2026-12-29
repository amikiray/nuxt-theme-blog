<script setup lang="ts">
const route = useRoute()
const isHome = computed(() => normalizePath(route.path) === '/')
</script>

<template>
  <div class="main-container flex min-h-dvh flex-col">
    <PageHeader />

    <div class="cat-stage relative flex w-full flex-1 flex-col">
      <!-- Single continuous SVG path for both ears + rounded cheeks + chin: zero ear-root seams, zero vertical walls -->
      <svg
        class="cat-head-backdrop pointer-events-none select-none overflow-visible"
        viewBox="0 0 1200 820"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <!-- Soft warm-rose outer ambient lift around the entire sculpted cat head -->
          <filter id="cat-head-outer-lift" x="-12%" y="-12%" width="124%" height="124%">
            <feDropShadow dx="0" dy="-2" stdDeviation="6" flood-color="#c87782" flood-opacity="0.08" />
            <feDropShadow dx="0" dy="8" stdDeviation="16" flood-color="#d48892" flood-opacity="0.12" />
          </filter>

          <!-- Multi-stage inward blurs producing a uniform sakura-pink rim diffusing smoothly inward -->
          <filter id="cat-head-in-tight" x="-12%" y="-12%" width="124%" height="124%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
          <filter id="cat-head-in-mid" x="-16%" y="-16%" width="132%" height="132%">
            <feGaussianBlur stdDeviation="30" />
          </filter>
          <filter id="cat-head-in-wide" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="58" />
          </filter>
          <filter id="cat-head-sheen-blur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="2.4" />
          </filter>

          <!-- Rapid-to-slow deepened blush strictly on upper ear tips melting into the uniform pink rim -->
          <linearGradient id="cat-head-ear-tip-tint" x1="0" y1="10" x2="0" y2="148" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ffa2a2" stop-opacity="0.90" />
            <stop offset="20%" stop-color="#ffbbbb" stop-opacity="0.56" />
            <stop offset="48%" stop-color="#ffd2d2" stop-opacity="0.20" />
            <stop offset="80%" stop-color="#ffe8e8" stop-opacity="0.04" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
          </linearGradient>

          <!-- Soft overhead plush specular sheen hugging the curved contour -->
          <linearGradient id="cat-head-rim-sheen" x1="0" y1="0" x2="0" y2="780" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.82" />
            <stop offset="55%" stop-color="#ffffff" stop-opacity="0.52" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0.18" />
          </linearGradient>

          <!-- Homepage bottom fade: preserves the gentle rounded mochi chin above the footer -->
          <linearGradient id="cat-head-fade-home" x1="0" y1="0" x2="0" y2="820" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="1" />
            <stop offset="72%" stop-color="#ffffff" stop-opacity="1" />
            <stop offset="86%" stop-color="#ffffff" stop-opacity="0.62" />
            <stop offset="96%" stop-color="#ffffff" stop-opacity="0.14" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
          </linearGradient>
          <mask id="cat-head-mask-home" maskUnits="userSpaceOnUse" x="-120" y="-80" width="1440" height="940">
            <rect x="-120" y="-80" width="1440" height="940" fill="url(#cat-head-fade-home)" />
          </mask>

          <!-- Content-page bottom fade: dissolves curved lower cheeks seamlessly into white before article text -->
          <linearGradient id="cat-head-fade-content" x1="0" y1="0" x2="0" y2="820" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="1" />
            <stop offset="54%" stop-color="#ffffff" stop-opacity="1" />
            <stop offset="70%" stop-color="#ffffff" stop-opacity="0.52" />
            <stop offset="84%" stop-color="#ffffff" stop-opacity="0.12" />
            <stop offset="92%" stop-color="#ffffff" stop-opacity="0" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
          </linearGradient>
          <mask id="cat-head-mask-content" maskUnits="userSpaceOnUse" x="-120" y="-80" width="1440" height="940">
            <rect x="-120" y="-80" width="1440" height="940" fill="url(#cat-head-fade-content)" />
          </mask>

          <!-- Single C1-continuous plush mochi cat-head contour (symmetric about x=600) -->
          <path
            id="cat-head-path"
            d="
              M 600 114
              L 636 114
              C 664 114, 678 96, 694 64
              L 718 22
              Q 730 4, 742 22
              L 774 78
              C 792 108, 814 128, 862 140
              C 1038 182, 1152 292, 1152 442
              C 1152 594, 1022 710, 796 744
              C 730 754, 666 758, 600 758
              C 534 758, 470 754, 404 744
              C 178 710, 48 594, 48 442
              C 48 292, 162 182, 338 140
              C 386 128, 408 108, 426 78
              L 458 22
              Q 470 4, 482 22
              L 506 64
              C 522 96, 536 114, 564 114
              Z
            "
          />
          <clipPath id="cat-head-clip">
            <use href="#cat-head-path" />
          </clipPath>
        </defs>

        <g :mask="isHome ? 'url(#cat-head-mask-home)' : 'url(#cat-head-mask-content)'">
          <!-- Outer ambient lift & clean luminous white center -->
          <use href="#cat-head-path" fill="#ffffff" filter="url(#cat-head-outer-lift)" />

          <!-- Uniform perimeter sakura-pink diffusing smoothly inward + deepened ear tips + 3D plush lip -->
          <g clip-path="url(#cat-head-clip)">
            <use href="#cat-head-path" stroke="#ffeded" stroke-opacity="0.92" stroke-width="230" filter="url(#cat-head-in-wide)" />
            <use href="#cat-head-path" stroke="#ffdada" stroke-opacity="0.88" stroke-width="112" filter="url(#cat-head-in-mid)" />
            <use href="#cat-head-path" stroke="#ffc6c6" stroke-opacity="0.86" stroke-width="40" filter="url(#cat-head-in-tight)" />
            <rect x="0" y="0" width="1200" height="150" fill="url(#cat-head-ear-tip-tint)" />
            <use href="#cat-head-path" stroke="url(#cat-head-rim-sheen)" stroke-width="6.5" transform="translate(0, 3.2)" filter="url(#cat-head-sheen-blur)" />
            <use href="#cat-head-path" stroke="#dca0a8" stroke-opacity="0.34" stroke-width="3" />
          </g>
        </g>
      </svg>

      <!-- Page content above backdrop (no overflow:hidden ancestor so position:sticky TOC works) -->
      <div class="page-inner relative z-10 flex-1">
        <slot />
      </div>
    </div>

    <PageFooter />
  </div>
</template>

<style scoped>
.main-container {
  /* Clip outer backdrop overhang on narrow screens without creating a scroll container that breaks position:sticky */
  overflow-x: clip;
}

.cat-stage {
  /* Mobile (<48rem): generous sloping cat-head shoulders wrapping the full oval face & terminal with chin cushion */
  --cat-head-w: clamp(43rem, 138vw, 52rem);
  margin-top: 0.25rem;
}

@media (min-width: 48rem) {
  .cat-stage {
    /* Tablet & desktop: complete unclipped rounded mochi cat head with breathing side margins */
    --cat-head-w: min(calc(100% - 1rem), 74rem);
    /* Tuck ear tips into the center whitespace of the desktop header while staying clear of nav and viewport top */
    margin-top: calc(-1 * clamp(1.25rem, calc(14vw - 5.75rem), 4.25rem));
  }
}

@media (min-width: 64rem) {
  .cat-stage {
    --cat-head-w: min(calc(100% - 3rem), 74rem);
  }
}

.cat-head-backdrop {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: var(--cat-head-w);
  height: auto;
  aspect-ratio: 1200 / 820;
  display: block;
  z-index: 0;
}

.page-inner {
  /* Place content cleanly below the ear crown with generous chin cushion on mobile/tablet and exact balance on desktop */
  padding-top: clamp(4.25rem, calc(18vw - 2.5rem), 11.4rem);
}
</style>
