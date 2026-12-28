<script setup lang="ts">
const route = useRoute()
const { blog } = useAppConfig()
const { posts, tags } = await useBlogPosts()

const selectedTags = computed(() => parseTagSlugParam(route.params.slug))

const filteredPosts = computed(() => {
  return posts.value.filter(post => matchesSelectedTags(post.tags, selectedTags.value))
})

const tagLabel = computed(() => selectedTags.value.join(', '))
const pageTitle = computed(() => {
  return tagLabel.value ? `Articles tagged ${tagLabel.value}` : 'All articles'
})
const pageDescription = computed(() => {
  return tagLabel.value
    ? `Browse articles tagged with ${tagLabel.value} on ${blog.title}.`
    : `${blog.title} — browse all articles.`
})
const terminalTitle = computed(() => {
  return tagLabel.value ? `articles --with ${tagLabel.value}` : 'articles --all'
})

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  ogType: 'website',
})
</script>

<template>
  <main>
    <h1 class="sr-only">{{ pageTitle }}</h1>
    <Face :tags="tags" :active-tags="selectedTags" :title="terminalTitle" />
    <CatMouth to="/blog" label="All articles" />
    <ArticleList
      :posts="filteredPosts"
      :empty-message="tagLabel ? `No articles found for tag: ${tagLabel}` : 'No articles found.'"
      show-reset-link
    />
  </main>
</template>
