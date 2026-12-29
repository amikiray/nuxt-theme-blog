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
    <section class="face-terminal mx-auto max-w-3xl text-xs text-white md:rounded md:text-sm" aria-label="Tag filter terminal">
      <div class="face-mask flex flex-col justify-center px-4 py-2.5 leading-[1.55] md:rounded md:px-5 md:py-3">
        <p class="m-0">{{ blog.terminalHost }}:~$ tags</p>
        <nav aria-label="Article tags" class="flex flex-wrap items-baseline gap-x-3.5 gap-y-0">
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
  background-color: color-mix(in srgb, var(--color-link) 66%, white);
  background-image: radial-gradient(
    color-mix(in srgb, var(--color-link) 72%, white),
    color-mix(in srgb, var(--color-link) 50%, white)
  );
  font-family: var(--font-mono);
  text-shadow: 0 1px 2px rgba(135, 42, 54, 0.22);
  box-shadow:
    0 1px 2px color-mix(in srgb, var(--color-accent) 4%, transparent),
    0 10px 24px -10px color-mix(in srgb, var(--color-link) 20%, transparent),
    inset 0 1px 0 rgba(255, 255, 255, 0.34);
}

.face-mask {
  background: repeating-linear-gradient(
    0deg,
    color-mix(in srgb, var(--color-accent) 6%, transparent),
    color-mix(in srgb, var(--color-accent) 6%, transparent) 1px,
    transparent 1px,
    transparent 2px
  );
}

.terminal-tag {
  text-decoration-thickness: 1.5px;
}
</style>
