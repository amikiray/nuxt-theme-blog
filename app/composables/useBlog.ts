import type { MaybeRefOrGetter } from 'vue'
import type { BlogPostSummary, SurroundItem } from '~/utils/blog'

interface RawBlogSummary {
  path: string
  title?: string | null
  description?: string | null
  date?: string | Date | null
  tags?: string | string[] | null
  draft?: boolean | null
}

function normalizeBlogSummaries(rawPosts: RawBlogSummary[]): BlogPostSummary[] {
  return rawPosts
    .filter(post => !post.draft)
    .map(post => ({
      path: normalizePath(post.path),
      title: post.title || post.path.split('/').pop() || 'Untitled',
      description: post.description || '',
      date: post.date ?? null,
      tags: normalizeTags(post.tags),
      draft: false,
    }))
    .sort(compareArticlesByDateDesc)
}

export async function useBlogPosts() {
  const { data, status, error, refresh } = await useAsyncData('blog-posts', async () => {
    const rawPosts = await queryCollection('blog')
      .select('path', 'title', 'description', 'date', 'tags', 'draft')
      .all()

    const posts = normalizeBlogSummaries(rawPosts)

    return {
      posts,
      tags: collectUniqueTags(posts),
    }
  })

  const posts = computed<BlogPostSummary[]>(() => data.value?.posts ?? [])
  const tags = computed<string[]>(() => data.value?.tags ?? [])

  return {
    posts,
    tags,
    status,
    error,
    refresh,
  }
}

export async function useBlogArticle(rawPath: MaybeRefOrGetter<string>) {
  const normalizedPath = computed(() => normalizePath(toValue(rawPath)))

  const { data, status, error } = await useAsyncData(
    () => `blog-article:${normalizedPath.value}`,
    async () => {
      const targetPath = normalizedPath.value
      const [article, rawPosts] = await Promise.all([
        queryCollection('blog').path(targetPath).first(),
        queryCollection('blog')
          .select('path', 'title', 'description', 'date', 'draft')
          .all(),
      ])

      if (!article || article.draft) {
        return {
          article: null,
          prev: null as SurroundItem | null,
          next: null as SurroundItem | null,
        }
      }

      const sorted = normalizeBlogSummaries(rawPosts)
      const currentIndex = sorted.findIndex(post => post.path === targetPath)
      const newer = currentIndex > 0 ? sorted[currentIndex - 1] : null
      const older = currentIndex >= 0 && currentIndex < sorted.length - 1 ? sorted[currentIndex + 1] : null

      return {
        article,
        prev: newer ? { path: newer.path, title: newer.title, description: newer.description } : null,
        next: older ? { path: older.path, title: older.title, description: older.description } : null,
      }
    },
    {
      watch: [normalizedPath],
    },
  )

  return {
    article: computed(() => data.value?.article ?? null),
    prev: computed<SurroundItem | null>(() => data.value?.prev ?? null),
    next: computed<SurroundItem | null>(() => data.value?.next ?? null),
    status,
    error,
  }
}
