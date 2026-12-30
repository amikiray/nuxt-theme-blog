<template>
  <div class="main-container flex min-h-dvh flex-col">
    <PageHeader />

    <div class="cat-stage relative flex w-full flex-1 flex-col">
      <!-- Single continuous edge-to-edge SVG cat-head arch: zero ear-root seams, zero 90° vertical side borders -->
      <svg
        class="cat-head-backdrop pointer-events-none select-none overflow-visible"
        viewBox="0 0 2000 1000"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <!-- Soft warm-rose outer ambient lift strictly along the sweeping upper silhouette -->
          <filter id="cat-head-outer-lift" x="-10%" y="-15%" width="120%" height="130%">
            <feDropShadow dx="0" dy="-2" stdDeviation="6" flood-color="#c87782" flood-opacity="0.08" />
            <feDropShadow dx="0" dy="-5" stdDeviation="15" flood-color="#d48892" flood-opacity="0.11" />
          </filter>

          <!-- Multi-stage inward blurs producing a uniform sakura-pink rim diffusing smoothly inward -->
          <filter id="cat-head-in-tight" x="-10%" y="-15%" width="120%" height="130%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
          <filter id="cat-head-in-mid" x="-12%" y="-18%" width="124%" height="136%">
            <feGaussianBlur stdDeviation="30" />
          </filter>
          <filter id="cat-head-in-wide" x="-16%" y="-22%" width="132%" height="144%">
            <feGaussianBlur stdDeviation="58" />
          </filter>
          <filter id="cat-head-sheen-blur" x="-8%" y="-10%" width="116%" height="120%">
            <feGaussianBlur stdDeviation="2.4" />
          </filter>

          <!-- Rapid-to-slow deepened blush strictly on upper ear tips melting into the uniform pink rim -->
          <linearGradient id="cat-head-ear-tip-tint" x1="0" y1="8" x2="0" y2="148" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ffa2a2" stop-opacity="0.90" />
            <stop offset="20%" stop-color="#ffbbbb" stop-opacity="0.56" />
            <stop offset="48%" stop-color="#ffd2d2" stop-opacity="0.20" />
            <stop offset="80%" stop-color="#ffe8e8" stop-opacity="0.04" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
          </linearGradient>

          <!-- Soft overhead plush specular sheen hugging the sweeping arch and ears -->
          <linearGradient id="cat-head-rim-sheen" x1="0" y1="0" x2="0" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.82" />
            <stop offset="65%" stop-color="#ffffff" stop-opacity="0.62" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0.35" />
          </linearGradient>

          <!-- Mask out the lower closing edge of the outer-lift fill so no bottom shadow ever appears -->
          <linearGradient id="cat-head-lift-fade" x1="0" y1="0" x2="0" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="1" />
            <stop offset="70%" stop-color="#ffffff" stop-opacity="1" />
            <stop offset="88%" stop-color="#ffffff" stop-opacity="0" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
          </linearGradient>
          <mask id="cat-head-lift-mask" maskUnits="userSpaceOnUse" x="-160" y="-80" width="2320" height="1140">
            <rect x="-160" y="-80" width="2320" height="1140" fill="url(#cat-head-lift-fade)" />
          </mask>

          <!-- Open C1-continuous sweeping top contour (exact elliptical arcs meeting ears tangentially at x=750 & x=1250) -->
          <path
            id="cat-head-contour"
            d="
              M -40 503.88
              A 1120 620 0 0 1 750 129.64
              C 798 123.6, 818 106, 836 74
              L 864 24
              Q 878 2, 892 24
              L 916 68
              C 932 98, 948 114, 976 114
              L 1024 114
              C 1052 114, 1068 98, 1084 68
              L 1108 24
              Q 1122 2, 1136 24
              L 1164 74
              C 1182 106, 1202 123.6, 1250 129.64
              A 1120 620 0 0 1 2040 503.88
            "
          />

          <!-- Closed interior fill shape beneath the sweeping arch (sides & bottom sit outside the visible border) -->
          <path
            id="cat-head-fill"
            d="
              M -40 503.88
              A 1120 620 0 0 1 750 129.64
              C 798 123.6, 818 106, 836 74
              L 864 24
              Q 878 2, 892 24
              L 916 68
              C 932 98, 948 114, 976 114
              L 1024 114
              C 1052 114, 1068 98, 1084 68
              L 1108 24
              Q 1122 2, 1136 24
              L 1164 74
              C 1182 106, 1202 123.6, 1250 129.64
              A 1120 620 0 0 1 2040 503.88
              L 2040 1080
              L -40 1080
              Z
            "
          />
          <clipPath id="cat-head-clip">
            <use href="#cat-head-fill" />
          </clipPath>
        </defs>

        <!-- Outer ambient lift & clean white body below the sweeping arch -->
        <g mask="url(#cat-head-lift-mask)">
          <use href="#cat-head-fill" fill="#ffffff" filter="url(#cat-head-outer-lift)" />
        </g>

        <!-- Uniform sakura-pink inward gradient + ear-tip deepening + 3D plush rim strictly along the open top contour -->
        <g clip-path="url(#cat-head-clip)">
          <use href="#cat-head-contour" stroke="#ffeded" stroke-opacity="0.92" stroke-width="230" filter="url(#cat-head-in-wide)" />
          <use href="#cat-head-contour" stroke="#ffdada" stroke-opacity="0.88" stroke-width="112" filter="url(#cat-head-in-mid)" />
          <use href="#cat-head-contour" stroke="#ffc6c6" stroke-opacity="0.86" stroke-width="40" filter="url(#cat-head-in-tight)" />
          <rect x="0" y="0" width="2000" height="150" fill="url(#cat-head-ear-tip-tint)" />
          <use href="#cat-head-contour" stroke="url(#cat-head-rim-sheen)" stroke-width="6.5" transform="translate(0, 3.2)" filter="url(#cat-head-sheen-blur)" />
          <use href="#cat-head-contour" stroke="#dca0a8" stroke-opacity="0.34" stroke-width="3" />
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
  /* Clip horizontal arch overhang and vertical backdrop tail without creating a scroll container (keeps position:sticky TOC working) */
  overflow: clip;
}

.cat-stage {
  /* Always wider than the viewport so the sweeping dome meets left/right browser edges at a gentle slope, never 90° vertical */
  --cat-head-w: max(calc(100vw + 14rem), clamp(58rem, calc(85vw + 41.25rem), 134rem));
  margin-top: 0.25rem;
}

@media (min-width: 48rem) {
  .cat-stage {
    /* Tuck ear tips into the center whitespace of the desktop header while staying clear of nav and viewport top */
    margin-top: calc(-1 * clamp(1.25rem, calc(14vw - 5.75rem), 4.25rem));
  }
}

.cat-head-backdrop {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: var(--cat-head-w);
  height: auto;
  aspect-ratio: 2000 / 1000;
  display: block;
  z-index: 0;
}

.page-inner {
  /* Keep widest article header (max-w-5xl), Face terminal, and homepage oval face cleanly below the sweeping arch */
  padding-top: clamp(4.75rem, calc(10vw + 1.5rem), 10.75rem);
}
</style>
