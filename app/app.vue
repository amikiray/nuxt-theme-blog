<script setup lang="ts">
const { blog } = useAppConfig()

useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} · ${blog.title}` : blog.title
  },
})

useSeoMeta({
  description: blog.description,
  ogSiteName: blog.title,
})
</script>

<template>
  <CatShell>
    <NuxtPage />
  </CatShell>
</template>
