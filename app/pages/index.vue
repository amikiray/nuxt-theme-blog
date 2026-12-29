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
          viewBox="0 0 424 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <!-- Lush sakura-pink hood cushion hugging the face opening while staying clear of the cat ears -->
            <radialGradient id="cat-face-hood-swell" cx="50%" cy="50%" r="50%">
              <stop offset="69%" stop-color="#ffcbcb" stop-opacity="0.88" />
              <stop offset="82%" stop-color="#ffdada" stop-opacity="0.56" />
              <stop offset="92%" stop-color="#ffeeee" stop-opacity="0.20" />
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
              <feGaussianBlur stdDeviation="10.5" />
            </filter>
            <filter id="cat-face-recess-rim" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.4" />
            </filter>
            <filter id="cat-face-muzzle-blur" x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="8.5" />
            </filter>

            <clipPath id="cat-face-oval">
              <ellipse cx="212" cy="160" rx="204" ry="152" />
            </clipPath>
            <clipPath id="cat-face-eye-left">
              <circle cx="145" cy="136" r="37.5" />
            </clipPath>
            <clipPath id="cat-face-eye-right">
              <circle cx="279" cy="136" r="37.5" />
            </clipPath>
          </defs>

          <!-- Lush ambient sakura-pink hood swell around the face opening (shifted slightly down to stay clear of the ears) -->
          <ellipse class="cat-hood-swell" cx="212" cy="166" rx="294" ry="214" fill="url(#cat-face-hood-swell)" />

          <!-- Subtle plush rim highlight along the lower outer hood lip -->
          <ellipse cx="212" cy="162" rx="206" ry="154" stroke="url(#cat-face-rim-light)" stroke-width="3.8" />

          <!-- Borderless recessed oval face window -->
          <ellipse cx="212" cy="160" rx="204" ry="152" fill="url(#cat-face-skin)" />

          <g clip-path="url(#cat-face-oval)">
            <!-- Soft airbrushed Siamese-style muzzle blush bridging between eyes and under ω -->
            <path
              class="cat-muzzle"
              d="M 187 148 C 189 123, 235 123, 237 148 C 239 173, 269 177, 273 200 C 277 225, 248 242, 212 242 C 176 242, 147 225, 151 200 C 155 177, 185 173, 187 148 Z"
              filter="url(#cat-face-muzzle-blur)"
            />

            <g class="cat-lineart">
              <!-- Left eye: white interior + clipped dark pupil + outer rim on top to prevent hairline seams -->
              <circle cx="145" cy="136" r="37.5" fill="#ffffff" />
              <g clip-path="url(#cat-face-eye-left)">
                <circle class="cat-pupil" cx="153.6" cy="129.4" r="35.3" fill="currentColor" />
              </g>
              <circle cx="145" cy="136" r="42.25" stroke="currentColor" stroke-width="10.5" />

              <!-- Right eye (horizontal mirror) -->
              <circle cx="279" cy="136" r="37.5" fill="#ffffff" />
              <g clip-path="url(#cat-face-eye-right)">
                <circle class="cat-pupil" cx="270.4" cy="129.4" r="35.3" fill="currentColor" />
              </g>
              <circle cx="279" cy="136" r="42.25" stroke="currentColor" stroke-width="10.5" />

              <!-- Connected plump ω mouth joining the lower-inner rim of both eyes -->
              <path
                d="M 168 174 C 160 191, 171 210, 190 210 C 202 210, 209.5 201, 212 189.5 C 214.5 201, 222 210, 234 210 C 253 210, 264 191, 256 174"
                stroke="currentColor"
                stroke-width="10.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>

            <!-- Velvety recessed shadow cast inward from the overhanging pink hood brow -->
            <ellipse
              cx="212"
              cy="171"
              rx="210"
              ry="157"
              stroke="#c87782"
              stroke-opacity="0.34"
              stroke-width="21"
              filter="url(#cat-face-recess-soft)"
            />
            <ellipse
              cx="212"
              cy="163"
              rx="205"
              ry="153"
              stroke="#b66b77"
              stroke-opacity="0.34"
              stroke-width="4.5"
              filter="url(#cat-face-recess-rim)"
            />
            <!-- Whisper-soft rose inner lip so the lower chin curve stays gently defined -->
            <ellipse
              cx="212"
              cy="160"
              rx="204"
              ry="152"
              stroke="#d89aa2"
              stroke-opacity="0.36"
              stroke-width="2.2"
            />
          </g>
        </svg>
      </NuxtLink>
    </div>
  </main>
</template>

<style scoped>
.cat-face-anchor {
  --face-w: clamp(17.25rem, calc(34vw + 10.5rem), 28.5rem);
  --face-pad-top: 0.25rem;
  /* Visual bottom of the ω stroke sits at y = 215.1 in the 424×320 viewBox */
  --face-mouth-bottom-in-svg: calc(var(--face-w) * 215.1 / 424);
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
  aspect-ratio: 424 / 320;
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
