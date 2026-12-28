<script setup lang="ts">
import type { BlogPostSummary } from '~/utils/blog'

const props = withDefaults(
  defineProps<{
    posts: BlogPostSummary[]
    emptyMessage?: string
    showResetLink?: boolean
  }>(),
  {
    emptyMessage: 'No articles found.',
    showResetLink: false,
  },
)

const PAW_ANGLES = [-28, 19, -15, 25, -22, 14, -31, 22, -18, 27] as const

function pawAngleForPath(path: string, index: number): number {
  let hash = index * 31
  for (let i = 0; i < path.length; i++) {
    hash = (hash * 33 + path.charCodeAt(i)) >>> 0
  }
  return PAW_ANGLES[hash % PAW_ANGLES.length] ?? -18
}

const displayPosts = computed(() =>
  props.posts.map((post, index) => {
    const parsedDate = parseArticleDate(post.date)
    return {
      ...post,
      shortDate: parsedDate ? formatShortArticleDate(parsedDate) : '',
      isoDate: parsedDate?.toISOString(),
      pawRotate: `${pawAngleForPath(post.path, index)}deg`,
    }
  }),
)
</script>

<template>
  <div class="px-4">
    <section class="mx-auto max-w-3xl py-6 sm:py-8">
      <template v-if="displayPosts.length > 0">
        <ul class="divide-y divide-accent/10 text-ink">
          <li
            v-for="article in displayPosts"
            :key="article.path"
            class="article-item group/item relative py-6 first:pt-2 sm:py-7"
          >
            <article>
              <NuxtLink
                :to="article.path"
                class="article-link block rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link"
              >
                <div class="relative flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <span
                    class="paw-cursor pointer-events-none absolute -left-9 top-0.5 hidden text-link/85 min-[880px]:inline-flex"
                    :style="{ '--paw-rotate': article.pawRotate }"
                    aria-hidden="true"
                  >
                    <CatPaw class="h-6 w-6" />
                  </span>

                  <h2 class="min-w-0 text-[1.125rem] font-semibold leading-snug tracking-[-0.01em] text-accent sm:text-[1.275rem]">
                    <span class="title-underline">{{ article.title }}</span>
                  </h2>

                  <time
                    v-if="article.shortDate"
                    :datetime="article.isoDate"
                    class="hidden shrink-0 font-mono text-xs tabular-nums text-muted transition-colors duration-250 ease-out group-hover/item:text-link sm:inline"
                  >
                    {{ article.shortDate }}
                  </time>
                </div>

                <p
                  v-if="article.description"
                  class="mt-2.5 line-clamp-2 text-[0.9375rem] leading-relaxed text-ink/70"
                >
                  {{ article.description }}
                </p>
              </NuxtLink>

              <div
                v-if="article.shortDate || article.tags.length > 0"
                class="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted"
              >
                <time
                  v-if="article.shortDate"
                  :datetime="article.isoDate"
                  class="tabular-nums sm:hidden"
                >
                  {{ article.shortDate }}
                </time>

                <ul v-if="article.tags.length > 0" class="flex flex-wrap items-center gap-x-3 gap-y-1" aria-label="Tags">
                  <li v-for="tag in article.tags" :key="tag">
                    <NuxtLink
                      :to="tagToPath(tag)"
                      class="article-tag transition-colors duration-200 ease-out hover:text-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
                    >
                      {{ tag }}
                    </NuxtLink>
                  </li>
                </ul>
              </div>
            </article>
          </li>
        </ul>

        <div
          class="mt-2 flex items-center justify-center gap-2 border-t border-accent/10 pt-6 font-mono text-xs tracking-wider text-muted/70 select-none"
          aria-hidden="true"
        >
          <span>~</span>
          <CatPaw class="h-3.5 w-3.5 -rotate-12 text-link/55" />
          <span>EOF {{ displayPosts.length }}</span>
          <CatPaw class="h-3.5 w-3.5 rotate-12 text-link/55" />
          <span>~</span>
        </div>
      </template>

      <div v-else class="border-y border-accent/10 py-10 text-center font-mono text-sm text-muted">
        <p class="inline-flex items-center gap-2">
          <CatPaw class="h-4 w-4 text-link/55" />
          <span>{{ emptyMessage }}</span>
        </p>
        <div v-if="showResetLink" class="mt-3">
          <NuxtLink
            to="/blog"
            class="text-xs font-medium text-link underline underline-offset-4 transition-opacity duration-200 ease-out hover:opacity-80"
          >
            cd /blog
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.paw-cursor {
  opacity: 0;
  transform: translateX(-6px) rotate(var(--paw-rotate, -18deg)) scale(0.92);
  transition:
    opacity 0.32s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.article-item:hover .paw-cursor,
.article-item:focus-within .paw-cursor {
  opacity: 1;
  transform: translateX(0) rotate(var(--paw-rotate, -18deg)) scale(1);
}

.title-underline {
  background-image: linear-gradient(
    color-mix(in srgb, var(--color-link) 85%, transparent),
    color-mix(in srgb, var(--color-link) 85%, transparent)
  );
  background-repeat: no-repeat;
  background-position: 0 100%;
  background-size: 0% 1.5px;
  padding-bottom: 3px;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
  transition:
    background-size 0.38s cubic-bezier(0.22, 1, 0.36, 1),
    color 0.28s ease-out;
}

.article-link:hover .title-underline,
.article-link:focus-visible .title-underline {
  background-size: 100% 1.5px;
  color: color-mix(in srgb, var(--color-accent) 72%, var(--color-link));
}

.article-tag::before {
  content: "#";
  opacity: 0.6;
}

@media (prefers-reduced-motion: reduce) {
  .paw-cursor,
  .title-underline {
    transition: none;
  }

  .paw-cursor {
    transform: rotate(var(--paw-rotate, -18deg));
  }
}
</style>
