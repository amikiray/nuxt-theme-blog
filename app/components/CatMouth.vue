<script setup lang="ts">
withDefaults(
  defineProps<{
    to?: string
    label?: string
  }>(),
  {
    to: '/blog',
    label: 'Browse all articles',
  },
)
</script>

<template>
  <div class="cat-mouth flex justify-center">
    <NuxtLink
      :to="to"
      :aria-label="label"
      class="nyaa-link inline-flex items-center justify-center rounded-md px-2 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link"
    >
      <CatOmega class="nyaa-svg" />
    </NuxtLink>
  </div>
</template>

<style scoped>
.cat-mouth {
  padding-top: var(--cat-mouth-gap);
}

.nyaa-svg {
  transition:
    transform 0.36s cubic-bezier(0.22, 1, 0.36, 1),
    filter 0.36s cubic-bezier(0.22, 1, 0.36, 1);
}

.nyaa-link:hover .nyaa-svg,
.nyaa-link:focus-visible .nyaa-svg {
  transform: scale(1.04);
  filter: drop-shadow(0 2px 6px color-mix(in srgb, var(--color-link) 28%, transparent));
}

.nyaa-link:active .nyaa-svg {
  transform: scale(0.97);
}

@media (prefers-reduced-motion: reduce) {
  .nyaa-svg {
    transition: none;
  }

  .nyaa-link:hover .nyaa-svg,
  .nyaa-link:focus-visible .nyaa-svg,
  .nyaa-link:active .nyaa-svg {
    transform: none;
    filter: none;
  }
}
</style>
