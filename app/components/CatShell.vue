<template>
  <div class="main-container flex min-h-dvh flex-col">
    <PageHeader />

    <div class="cat-stage flex flex-1 flex-col">
      <!-- Unified cat-ear + forehead arch cap in normal flow: never clips on wide screens, never detaches on narrow screens -->
      <div class="cat-cap pointer-events-none select-none" aria-hidden="true">
        <svg
          class="cat-ears"
          viewBox="0 0 360 132"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="cat-ear-gradient" x1="0" y1="9" x2="0" y2="132" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="var(--color-surface-ear-tip)" />
              <stop offset="10%" stop-color="var(--color-surface-ear-upper)" />
              <stop offset="22%" stop-color="var(--color-surface-ear-mid)" />
              <stop offset="38%" stop-color="var(--color-surface-ear-lower)" />
              <stop offset="61%" stop-color="var(--color-surface-arch)" />
              <stop offset="80%" stop-color="#ffeded" />
              <stop offset="100%" stop-color="var(--color-surface-ear-embed)" />
            </linearGradient>
          </defs>
          <path
            d="M 2 132 L 2 104.5 Q 37.43 84 49.1 62 L 72.2 18.48 Q 82 0 91.8 18.48 L 114.9 62 Q 126.57 84 148 84 L 212 84 Q 233.43 84 245.1 62 L 268.2 18.48 Q 278 0 287.8 18.48 L 310.9 62 Q 322.57 84 358 104.5 L 358 132 Z"
            fill="url(#cat-ear-gradient)"
          />
        </svg>
        <div class="cat-arch" />
      </div>

      <div class="page-content relative z-10 -mt-px flex-1">
        <div class="page-inner">
          <slot />
        </div>
      </div>
    </div>

    <PageFooter />
  </div>
</template>

<style scoped>
.cat-stage {
  --ear-w: clamp(15rem, 56vw, 28.5rem);
  /* 84/360 of the 360x132 viewBox rises above the arch peak; the lower 48/360 embeds into the arch */
  --ear-rise: calc(var(--ear-w) * 84 / 360);
  --cat-curve: clamp(28px, calc(10vw + 4px), 136px);
  /* Keep content strictly below the arch edge across 768px–960px viewports while avoiding desktop dead space */
  --arch-tuck: clamp(0px, calc(var(--cat-curve) - 4.75rem), 3.75rem);
  /* Double-exponential ease-out gradient shared by .cat-arch and .page-content: matches SVG at y=84..132 and fades slowly down the cat body */
  --cat-body-gradient: linear-gradient(
    to bottom,
    var(--color-surface-arch) 0%,
    var(--color-surface-ear-embed) 10%,
    var(--color-surface-soft) 24%,
    #fff8f8 42%,
    #fffbfb 62%,
    #fffdfd 82%,
    #ffffff 100%
  );
  --cat-body-gradient-size: 100% 38rem;
}

.cat-cap {
  position: relative;
  z-index: 0;
  margin-top: 0.25rem;
  padding-top: var(--ear-rise);
  /* Two-stage warm rose-mauve ambient lift: smooth falloff without muddy grey seams or hard outlines */
  filter:
    drop-shadow(0 -0.1rem 0.35rem color-mix(in srgb, var(--color-accent) 2.5%, var(--color-link) 2.5%))
    drop-shadow(0 -0.25rem 1.25rem color-mix(in srgb, var(--color-accent) 3%, var(--color-link) 7%));
}

@media (min-width: 48rem) {
  .cat-cap {
    /* Tuck ear tips into the center whitespace of the desktop header while staying clear of the nav and viewport top */
    margin-top: calc(-1 * clamp(1.25rem, calc(14vw - 5.75rem), 4rem));
  }
}

.cat-ears {
  position: absolute;
  top: 0;
  left: 50%;
  z-index: 0;
  transform: translateX(-50%);
  width: var(--ear-w);
  height: auto;
  aspect-ratio: 360 / 132;
  display: block;
}

.cat-arch {
  position: relative;
  z-index: 1;
  height: var(--cat-curve);
  background-color: #ffffff;
  background-image: var(--cat-body-gradient);
  background-repeat: no-repeat;
  background-size: var(--cat-body-gradient-size);
  background-position: 0 0;
  border-top-left-radius: 50% var(--cat-curve);
  border-top-right-radius: 50% var(--cat-curve);
}

.page-content {
  background-color: #ffffff;
  background-image: var(--cat-body-gradient);
  background-repeat: no-repeat;
  background-size: var(--cat-body-gradient-size);
  /* Align seamlessly with the bottom of .cat-arch, compensating for -mt-px */
  background-position: 0 calc(-1 * var(--cat-curve) + 1px);
}

.page-inner {
  margin-top: calc(-1 * var(--arch-tuck));
  padding-top: 0.75rem;
}
</style>
