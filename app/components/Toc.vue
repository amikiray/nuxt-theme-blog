<script setup lang="ts">
import type { TocLink } from '@nuxt/content'

const props = withDefaults(
  defineProps<{
    links?: TocLink[]
  }>(),
  {
    links: () => [],
  },
)

function flattenLinks(items: TocLink[]): TocLink[] {
  const result: TocLink[] = []
  for (const item of items) {
    result.push(item)
    if (item.children?.length) {
      result.push(...flattenLinks(item.children))
    }
  }
  return result
}

const flatLinks = computed(() => flattenLinks(props.links ?? []))
const activeId = ref<string>('')
const mobileDetails = ref<HTMLDetailsElement | null>(null)

function handleSelectLink(id: string, closeMobile = false) {
  activeId.value = id
  if (closeMobile && mobileDetails.value) {
    mobileDetails.value.open = false
  }
}

function depthPaddingClass(depth?: number): string {
  switch (depth) {
    case 3:
      return 'pl-3'
    case 4:
      return 'pl-6'
    case 5:
      return 'pl-9'
    case 6:
      return 'pl-11'
    default:
      return ''
  }
}

let observer: IntersectionObserver | null = null

function setupObserver() {
  observer?.disconnect()
  observer = null

  if (!import.meta.client || flatLinks.value.length === 0) {
    return
  }

  const headings = flatLinks.value
    .map(link => document.getElementById(link.id))
    .filter((el): el is HTMLElement => el !== null)

  if (headings.length === 0) {
    return
  }

  activeId.value = headings[0]?.id ?? ''

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]?.target.id) {
        activeId.value = visible[0].target.id
        return
      }

      let current = headings[0]?.id ?? ''
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= 120) {
          current = heading.id
        }
        else {
          break
        }
      }
      if (current) {
        activeId.value = current
      }
    },
    {
      rootMargin: '-16px 0px -70% 0px',
      threshold: 0,
    },
  )

  for (const heading of headings) {
    observer.observe(heading)
  }
}

onMounted(() => {
  setupObserver()
})

watch(flatLinks, async () => {
  if (import.meta.client) {
    await nextTick()
    setupObserver()
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
})
</script>

<template>
  <div v-if="flatLinks.length > 0" class="toc-container">
    <!-- Collapsible TOC for mobile viewports -->
    <details ref="mobileDetails" class="rounded-lg border border-slate-200 bg-slate-50/90 p-3 md:hidden">
      <summary class="cursor-pointer select-none text-sm font-bold text-ink">
        Table of contents
      </summary>
      <nav aria-label="Table of contents" class="mt-2 border-t border-slate-200 pt-2">
        <ul class="flex flex-col gap-1.5 text-sm">
          <li
            v-for="link in flatLinks"
            :key="link.id"
            :class="depthPaddingClass(link.depth)"
          >
            <a
              :href="`#${link.id}`"
              class="block py-0.5 text-slate-600 transition-colors duration-200 ease-out hover:text-link"
              :class="{ 'font-semibold text-link': activeId === link.id }"
              @click="handleSelectLink(link.id, true)"
            >
              {{ link.text }}
            </a>
          </li>
        </ul>
      </nav>
    </details>

    <!-- Sticky TOC for desktop viewports -->
    <nav
      aria-label="Table of contents"
      class="hidden max-h-[calc(100vh-4rem)] overflow-auto rounded-lg border border-slate-200 bg-slate-50/90 p-4 md:block"
    >
      <p class="mb-2 border-b border-slate-200 pb-2 text-sm font-bold tracking-wide text-ink">
        Table of contents
      </p>
      <ul class="flex flex-col gap-1.5 text-sm">
        <li
          v-for="link in flatLinks"
          :key="link.id"
          :class="depthPaddingClass(link.depth)"
        >
          <a
            :href="`#${link.id}`"
            class="block py-0.5 text-slate-500 transition-colors duration-200 ease-out hover:text-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
            :class="{ 'font-semibold text-link': activeId === link.id }"
            @click="handleSelectLink(link.id)"
          >
            {{ link.text }}
          </a>
        </li>
      </ul>
    </nav>
  </div>
</template>
