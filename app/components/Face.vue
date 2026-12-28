<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    tags?: string[]
    title: string
    activeTags?: string[]
  }>(),
  {
    tags: () => [],
    activeTags: () => [],
  },
)

const { blog } = useAppConfig()

const activeTagSet = computed(
  () => new Set(props.activeTags.map(tag => tag.toLowerCase())),
)

const isAllActive = computed(() => activeTagSet.value.size === 0)

function isTagActive(tag: string): boolean {
  return activeTagSet.value.has(tag.toLowerCase())
}
</script>

<template>
  <div class="md:px-4">
    <section class="face-terminal mx-auto max-w-3xl text-sm text-white md:rounded md:text-base" aria-label="Tag filter terminal">
      <div class="face-mask flex min-h-[var(--cat-face-height)] flex-col justify-center p-4 leading-[1.65] md:rounded md:px-6 md:py-5">
        <p class="m-0">{{ blog.terminalHost }}:~$ tags</p>
        <nav aria-label="Article tags" class="flex flex-wrap items-baseline gap-x-4 gap-y-0">
          <NuxtLink
            v-for="tag in tags"
            :key="tag"
            :to="tagToPath(tag)"
            :aria-current="isTagActive(tag) ? 'page' : undefined"
            class="terminal-tag -mx-1 rounded px-1 transition-colors duration-200 ease-out hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
            :class="{ 'bg-white/25 font-semibold underline underline-offset-3': isTagActive(tag) }"
          >
            {{ tag }}
          </NuxtLink>
          <NuxtLink
            to="/blog"
            :aria-current="isAllActive ? 'page' : undefined"
            class="terminal-tag -mx-1 rounded px-1 transition-colors duration-200 ease-out hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
            :class="{ 'bg-white/25 font-semibold underline underline-offset-3': isAllActive }"
          >
            all
          </NuxtLink>
        </nav>
        <p class="m-0">{{ blog.terminalHost }}:~$ ^C</p>
        <p class="m-0 break-all">{{ blog.terminalHost }}:~$ {{ title }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.face-terminal {
  background-color: var(--color-link);
  background-image: radial-gradient(
    color-mix(in srgb, var(--color-link) 96%, white),
    color-mix(in srgb, var(--color-link) 65%, white)
  );
  font-family: var(--font-mono);
  text-shadow: 0 1px 2px rgba(120, 35, 45, 0.22);
  box-shadow:
    0 1px 2px color-mix(in srgb, var(--color-accent) 6%, transparent),
    0 10px 26px -10px color-mix(in srgb, var(--color-link) 22%, var(--color-accent) 6%),
    inset 0 1px 0 rgba(255, 255, 255, 0.22);
}

.face-mask {
  background: repeating-linear-gradient(
    0deg,
    color-mix(in srgb, var(--color-accent) 15%, transparent),
    color-mix(in srgb, var(--color-accent) 15%, transparent) 1px,
    transparent 1px,
    transparent 2px
  );
}

.terminal-tag {
  text-decoration-thickness: 1.5px;
}
</style>
