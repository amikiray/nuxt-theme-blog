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
        class="cat-face relative inline-flex items-center justify-center rounded-[50%] px-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link sm:px-3"
      >
        <!-- Recessed borderless oval face window nestled seamlessly in the pink cat-ear head -->
        <svg
          class="cat-face-svg relative z-10 block overflow-visible"
          viewBox="0 0 400 312"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <!-- Wide seamless sakura-pink hood cushion melting out into the page's cat-head gradient -->
            <radialGradient id="cat-face-hood-swell" cx="50%" cy="46%" r="54%">
              <stop offset="56%" stop-color="#ffcbcb" stop-opacity="0.88" />
              <stop offset="72%" stop-color="#ffe0e0" stop-opacity="0.52" />
              <stop offset="88%" stop-color="#fff0f0" stop-opacity="0.18" />
              <stop offset="100%" stop-color="#fff8f8" stop-opacity="0" />
            </radialGradient>

            <!-- Soft porcelain-white dome for the inner oval face -->
            <radialGradient id="cat-face-skin" cx="50%" cy="46%" r="56%">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="78%" stop-color="#fffcfa" />
              <stop offset="100%" stop-color="#fff4ee" />
            </radialGradient>

            <!-- Overhead light catching only the lower outer lip of the recessed hood opening -->
            <linearGradient id="cat-face-rim-light" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
              <stop offset="52%" stop-color="#ffffff" stop-opacity="0.22" />
              <stop offset="100%" stop-color="#ffffff" stop-opacity="0.92" />
            </linearGradient>

            <filter id="cat-face-recess-soft" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
            <filter id="cat-face-recess-rim" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.2" />
            </filter>
            <filter id="cat-face-muzzle-blur" x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="8.5" />
            </filter>

            <clipPath id="cat-face-oval">
              <ellipse cx="200" cy="156" rx="166" ry="124" />
            </clipPath>
            <clipPath id="cat-face-eye-left">
              <circle cx="133" cy="136" r="37.5" />
            </clipPath>
            <clipPath id="cat-face-eye-right">
              <circle cx="267" cy="136" r="37.5" />
            </clipPath>
          </defs>

          <!-- Seamless ambient sakura-pink hood swell around the face opening (no hard outer edge) -->
          <ellipse class="cat-hood-swell" cx="200" cy="153" rx="258" ry="196" fill="url(#cat-face-hood-swell)" />

          <!-- Subtle plush rim highlight along the lower outer hood lip -->
          <ellipse cx="200" cy="158" rx="168" ry="126" stroke="url(#cat-face-rim-light)" stroke-width="3.5" />

          <!-- Borderless recessed oval face window -->
          <ellipse cx="200" cy="156" rx="166" ry="124" fill="url(#cat-face-skin)" />

          <g clip-path="url(#cat-face-oval)">
            <!-- Soft airbrushed Siamese-style muzzle blush bridging between eyes and under ω -->
            <path
              class="cat-muzzle"
              d="M 175 148 C 177 123, 223 123, 225 148 C 227 173, 257 177, 261 200 C 265 225, 236 242, 200 242 C 164 242, 135 225, 139 200 C 143 177, 173 173, 175 148 Z"
              filter="url(#cat-face-muzzle-blur)"
            />

            <g class="cat-lineart">
              <!-- Left eye: white interior + clipped dark pupil + outer rim on top to prevent hairline seams -->
              <circle cx="133" cy="136" r="37.5" fill="#ffffff" />
              <g clip-path="url(#cat-face-eye-left)">
                <circle class="cat-pupil" cx="141.6" cy="129.4" r="35.3" fill="currentColor" />
              </g>
              <circle cx="133" cy="136" r="42.25" stroke="currentColor" stroke-width="10.5" />

              <!-- Right eye (horizontal mirror) -->
              <circle cx="267" cy="136" r="37.5" fill="#ffffff" />
              <g clip-path="url(#cat-face-eye-right)">
                <circle class="cat-pupil" cx="258.4" cy="129.4" r="35.3" fill="currentColor" />
              </g>
              <circle cx="267" cy="136" r="42.25" stroke="currentColor" stroke-width="10.5" />

              <!-- Connected plump ω mouth joining the lower-inner rim of both eyes -->
              <path
                d="M 156 174 C 148 191, 159 210, 178 210 C 190 210, 197.5 201, 200 189.5 C 202.5 201, 210 210, 222 210 C 241 210, 252 191, 244 174"
                stroke="currentColor"
                stroke-width="10.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>

            <!-- Velvety recessed shadow cast inward from the overhanging pink hood brow -->
            <ellipse
              cx="200"
              cy="166"
              rx="171"
              ry="128"
              stroke="#c87782"
              stroke-opacity="0.34"
              stroke-width="18"
              filter="url(#cat-face-recess-soft)"
            />
            <ellipse
              cx="200"
              cy="159"
              rx="167"
              ry="125"
              stroke="#b66b77"
              stroke-opacity="0.34"
              stroke-width="4.2"
              filter="url(#cat-face-recess-rim)"
            />
            <!-- Whisper-soft rose inner lip so the lower chin curve stays gently defined -->
            <ellipse
              cx="200"
              cy="156"
              rx="166"
              ry="124"
              stroke="#d89aa2"
              stroke-opacity="0.36"
              stroke-width="2"
            />
          </g>
        </svg>
      </NuxtLink>
    </div>
  </main>
</template>

<style scoped>
.cat-face-anchor {
  --face-w: clamp(17.25rem, calc(34vw + 10.5rem), 28rem);
  --face-pad-top: 0.25rem;
  /* Visual bottom of the ω stroke sits at y = 215.1 in the 400×312 viewBox */
  --face-mouth-bottom-in-svg: calc(var(--face-w) * 215.1 / 400);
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

.cat-face-svg {
  width: var(--face-w);
  height: auto;
  aspect-ratio: 400 / 312;
  transform-origin: center 55%;
  transition: transform 0.42s var(--ease-silk);
}

.cat-face:hover .cat-face-svg,
.cat-face:focus-visible .cat-face-svg {
  transform: translateY(-2px) scale(1.02);
}

.cat-hood-swell {
  opacity: 0.92;
  transition: opacity 0.48s var(--ease-silk);
}

.cat-face:hover .cat-hood-swell,
.cat-face:focus-visible .cat-hood-swell {
  opacity: 1;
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
  .cat-face-svg,
  .cat-hood-swell,
  .cat-muzzle,
  .cat-pupil {
    transition: none;
  }

  .cat-face:active,
  .cat-face:hover .cat-face-svg,
  .cat-face:focus-visible .cat-face-svg,
  .cat-face:hover .cat-pupil,
  .cat-face:focus-visible .cat-pupil {
    transform: none;
  }
}
</style>
