export interface BlogPostSummary {
  path: string
  title: string
  description: string
  date?: string | Date | null
  tags: string[]
  draft?: boolean
}

export interface SurroundItem {
  path: string
  title: string
  description?: string
}

const LOOSE_DATE_RE = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?$/
const dateFormatterCache = new Map<string, Intl.DateTimeFormat>()

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value)
  }
  catch {
    return value
  }
}

function getDateFormatter(locale: string): Intl.DateTimeFormat {
  let formatter = dateFormatterCache.get(locale)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    })
    dateFormatterCache.set(locale, formatter)
  }
  return formatter
}

export function normalizePath(path: string): string {
  if (!path || path === '/') {
    return '/'
  }
  const decoded = safeDecode(path)
  const stripped = decoded.replace(/\/+$/, '')
  if (!stripped) {
    return '/'
  }
  return stripped.startsWith('/') ? stripped : `/${stripped}`
}

export function normalizeTags(raw?: string | string[] | null): string[] {
  if (!raw) {
    return []
  }
  const list = Array.isArray(raw) ? raw : [raw]
  const seen = new Set<string>()
  const result: string[] = []

  for (const item of list) {
    if (typeof item !== 'string') {
      continue
    }
    const trimmed = item.trim()
    if (!trimmed) {
      continue
    }
    const key = trimmed.toLowerCase()
    if (!seen.has(key)) {
      seen.add(key)
      result.push(trimmed)
    }
  }
  return result
}

export function tagToPath(tag: string): string {
  const segments = tag
    .split('/')
    .map(segment => segment.trim().toLowerCase())
    .filter(segment => segment.length > 0 && segment !== '.' && segment !== '..')
    .map(segment => encodeURIComponent(segment))

  return segments.length > 0 ? `/blog/tags/${segments.join('/')}` : '/blog'
}

export function parseTagSlugParam(slug: string | string[] | undefined): string[] {
  if (!slug) {
    return []
  }
  const raw = Array.isArray(slug)
    ? slug.map(safeDecode).join('/')
    : safeDecode(slug)

  return normalizeTags(raw.split(','))
}

export function parseQueryTags(raw: unknown): string[] {
  if (!raw) {
    return []
  }
  const items = Array.isArray(raw) ? raw : [raw]
  const flattened: string[] = []

  for (const item of items) {
    if (typeof item === 'string') {
      flattened.push(...item.split(','))
    }
  }
  return normalizeTags(flattened)
}

export function parseArticleDate(value?: string | Date | null): Date | null {
  if (!value) {
    return null
  }
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value
  }
  const trimmed = value.trim()
  if (!trimmed) {
    return null
  }

  // Handle non-ISO dates like "2020-2-27 23:55:01" deterministically in UTC across all engines.
  const match = LOOSE_DATE_RE.exec(trimmed)
  if (match) {
    const year = Number(match[1])
    const month = Number(match[2])
    const day = Number(match[3])
    const hour = match[4] ? Number(match[4]) : 0
    const minute = match[5] ? Number(match[5]) : 0
    const second = match[6] ? Number(match[6]) : 0

    if (
      month < 1 || month > 12
      || day < 1 || day > 31
      || hour > 23 || minute > 59 || second > 59
    ) {
      return null
    }

    const utc = new Date(Date.UTC(year, month - 1, day, hour, minute, second))
    if (
      utc.getUTCFullYear() === year
      && utc.getUTCMonth() === month - 1
      && utc.getUTCDate() === day
    ) {
      return utc
    }
    return null
  }

  const parsed = new Date(trimmed)
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

export function formatArticleDate(value?: string | Date | null, locale = 'en-US'): string {
  const parsed = parseArticleDate(value)
  if (!parsed) {
    return ''
  }
  return getDateFormatter(locale).format(parsed)
}

export function formatShortArticleDate(value?: string | Date | null): string {
  const parsed = parseArticleDate(value)
  if (!parsed) {
    return ''
  }
  const year = parsed.getUTCFullYear()
  const month = String(parsed.getUTCMonth() + 1).padStart(2, '0')
  const day = String(parsed.getUTCDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function compareArticlesByDateDesc(
  a: Pick<BlogPostSummary, 'date' | 'path'>,
  b: Pick<BlogPostSummary, 'date' | 'path'>,
): number {
  const timeA = parseArticleDate(a.date)?.getTime() ?? Number.NEGATIVE_INFINITY
  const timeB = parseArticleDate(b.date)?.getTime() ?? Number.NEGATIVE_INFINITY
  if (timeA !== timeB) {
    return timeB - timeA
  }
  return a.path.localeCompare(b.path)
}

export function collectUniqueTags(posts: Pick<BlogPostSummary, 'tags'>[]): string[] {
  const byLower = new Map<string, string>()
  for (const post of posts) {
    for (const tag of post.tags) {
      const key = tag.toLowerCase()
      if (!byLower.has(key)) {
        byLower.set(key, tag)
      }
    }
  }
  return [...byLower.values()].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }))
}

export function matchesSelectedTags(postTags: string[], selectedTags: string[]): boolean {
  if (selectedTags.length === 0) {
    return true
  }
  const normalizedPostTags = new Set(postTags.map(tag => tag.toLowerCase()))
  return selectedTags.every(tag => normalizedPostTags.has(tag.toLowerCase()))
}
