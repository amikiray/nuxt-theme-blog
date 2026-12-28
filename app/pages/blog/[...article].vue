<script setup lang="ts">
const route = useRoute()
const { blog } = useAppConfig()

const { article, prev, next, status } = await useBlogArticle(() => route.path)

if (!article.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Article not found',
    fatal: true,
  })
}

watch([article, status], ([current, currentStatus]) => {
  if (!current && currentStatus === 'success') {
    showError(createError({
      statusCode: 404,
      statusMessage: 'Article not found',
    }))
  }
})

const articleTags = computed(() => normalizeTags(article.value?.tags))
const parsedDate = computed(() => parseArticleDate(article.value?.date))
const formattedDate = computed(() => (parsedDate.value ? formatArticleDate(parsedDate.value, blog.locale) : ''))
const parsedIsoDate = computed(() => parsedDate.value?.toISOString())
const tocLinks = computed(() => article.value?.body?.toc?.links ?? [])
const hasToc = computed(() => tocLinks.value.length > 0)

useSeoMeta({
  title: () => article.value?.title ?? 'Article',
  description: () => article.value?.description || blog.description,
  ogTitle: () => article.value?.title ?? blog.title,
  ogDescription: () => article.value?.description || blog.description,
  ogType: 'article',
})
</script>

<template>
  <main v-if="article" id="main" class="mx-auto max-w-5xl px-4 py-4 md:py-8">
    <div class="mb-4">
      <NuxtLink
        to="/blog"
        class="group inline-flex items-center gap-1 text-sm font-medium text-muted transition-colors duration-200 ease-out hover:text-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
      >
        <span class="transition-transform duration-200 ease-out group-hover:-translate-x-0.5 motion-reduce:transform-none" aria-hidden="true">←</span>
        <span>All articles</span>
      </NuxtLink>
    </div>

    <header class="pb-8 pt-2">
      <h1 class="text-3xl font-bold leading-snug tracking-[-0.015em] text-ink sm:text-4xl">
        {{ article.title }}
      </h1>

      <div
        v-if="formattedDate || articleTags.length > 0"
        class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted"
      >
        <time v-if="formattedDate" :datetime="parsedIsoDate">
          Published @ {{ formattedDate }}
        </time>
        <ul v-if="articleTags.length > 0" class="flex flex-wrap items-center gap-2" aria-label="Article tags">
          <li v-for="tag in articleTags" :key="tag">
            <NuxtLink
              :to="tagToPath(tag)"
              class="article-tag underline decoration-muted/40 underline-offset-4 transition-colors duration-200 ease-out hover:text-link hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
            >
              {{ tag }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </header>

    <hr class="border-slate-200" />

    <section
      class="mt-8"
      :class="hasToc ? 'grid grid-cols-1 gap-8 md:grid-cols-8' : 'mx-auto max-w-3xl'"
    >
      <aside v-if="hasToc" class="md:col-span-2 md:col-start-7 md:row-start-1">
        <div class="md:sticky md:top-6">
          <Toc :links="tocLinks" />
        </div>
      </aside>

      <article
        class="article-prose prose max-w-none min-w-0"
        :class="hasToc ? 'md:col-span-6 md:col-start-1 md:row-start-1' : ''"
      >
        <ContentRenderer :value="article">
          <template #empty>
            <p class="text-muted">No content found.</p>
          </template>
        </ContentRenderer>
      </article>
    </section>

    <Switch :prev="prev" :next="next" />
  </main>
</template>

<style scoped>
.article-tag::before {
  content: "#";
}
</style>
