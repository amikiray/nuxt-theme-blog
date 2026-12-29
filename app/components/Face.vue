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
  <div class="face-wrapper md:px-4">
    <section
      class="face-terminal mx-auto max-w-3xl border-y text-xs md:rounded-md md:border md:text-sm"
      aria-label="Tag filter terminal"
    >
      <div class="face-mask flex flex-col justify-center px-4 py-2.5 leading-[1.55] md:rounded-md md:px-5 md:py-3">
        <p class="m-0">{{ blog.terminalHost }}:~$ tags</p>
        <nav aria-label="Article tags" class="flex flex-wrap items-baseline gap-x-3.5 gap-y-0">
          <NuxtLink
            v-for="tag in tags"
            :key="tag"
            :to="tagToPath(tag)"
            :aria-current="isTagActive(tag) ? 'page' : undefined"
            class="terminal-tag -mx-1 rounded px-1 transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-link"
            :class="{ 'is-active font-semibold underline underline-offset-3': isTagActive(tag) }"
          >
            {{ tag }}
          </NuxtLink>
          <NuxtLink
            to="/blog"
            :aria-current="isAllActive ? 'page' : undefined"
            class="terminal-tag -mx-1 rounded px-1 transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-link"
            :class="{ 'is-active font-semibold underline underline-offset-3': isAllActive }"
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
.face-wrapper {
  /* Keep top corners of the terminal strictly clear below the sweeping cat-head arch across all viewports
     while aligning CatMouth with the homepage ω mouth on desktop */
  margin-top: clamp(2rem, calc(8.5vw - 0.5rem), 4.3125rem);
}

.face-terminal {
  color: #6b4852;
  background-color: #fff2f3;
  background-image: radial-gradient(#fff6f6, #ffecee);
  border-color: color-mix(in srgb, #dca0a8 38%, transparent);
  font-family: var(--font-mono);
  box-shadow:
    0 2px 6px color-mix(in srgb, #c87782 6%, transparent),
    0 10px 24px -10px color-mix(in srgb, #d48892 14%, transparent),
    inset 0 1px 0 rgba(255, 255, 255, 0.85);
}

.face-mask {
  background: repeating-linear-gradient(
    0deg,
    color-mix(in srgb, #dca0a8 6%, transparent),
    color-mix(in srgb, #dca0a8 6%, transparent) 1px,
    transparent 1px,
    transparent 2px
  );
}

.terminal-tag {
  text-decoration-thickness: 1.5px;
}

.terminal-tag:hover {
  background-color: color-mix(in srgb, var(--color-link) 12%, transparent);
  color: #d95b66;
}

.terminal-tag.is-active {
  background-color: color-mix(in srgb, var(--color-link) 16%, transparent);
  color: #d95b66;
}
</style>
