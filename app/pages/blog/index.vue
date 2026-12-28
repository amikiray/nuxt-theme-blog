<script setup lang="ts">
const route = useRoute()
const { blog } = useAppConfig()
const { posts, tags } = await useBlogPosts()

const selectedTags = computed(() => parseQueryTags(route.query.tags))

const filteredPosts = computed(() => {
  return posts.value.filter(post => matchesSelectedTags(post.tags, selectedTags.value))
})

const terminalTitle = computed(() => {
  if (selectedTags.value.length === 0) {
    return 'articles --all'
  }
  return `articles --with ${selectedTags.value.join(',')}`
})

const pageTitle = computed(() => {
  if (selectedTags.value.length === 0) {
    return 'All articles'
  }
  return `Articles tagged ${selectedTags.value.join(', ')}`
})

const pageDescription = computed(() => {
  if (selectedTags.value.length === 0) {
    return `${blog.title} — browse all articles.`
  }
  return `Articles tagged with ${selectedTags.value.join(', ')} on ${blog.title}.`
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
      :empty-message="selectedTags.length > 0 ? `No articles found for tag: ${selectedTags.join(', ')}` : 'No articles published yet.'"
      :show-reset-link="selectedTags.length > 0"
    />
  </main>
</template>
