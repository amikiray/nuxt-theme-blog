import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  collectUniqueTags,
  compareArticlesByDateDesc,
  formatArticleDate,
  formatShortArticleDate,
  matchesSelectedTags,
  normalizePath,
  normalizeTags,
  parseArticleDate,
  parseQueryTags,
  parseTagSlugParam,
  tagToPath,
} from '../app/utils/blog.ts'

describe('normalizePath', () => {
  it('strips trailing slashes and preserves leading slash', () => {
    assert.equal(normalizePath('/blog/hello/'), '/blog/hello')
    assert.equal(normalizePath('/blog/hello///'), '/blog/hello')
    assert.equal(normalizePath('blog/hello'), '/blog/hello')
    assert.equal(normalizePath('/'), '/')
    assert.equal(normalizePath(''), '/')
  })

  it('safely decodes percent-encoded paths without throwing on invalid sequences', () => {
    assert.equal(normalizePath('/blog/%E4%B8%AD%E6%96%87/'), '/blog/中文')
    assert.equal(normalizePath('/blog/%E0%A4%A/'), '/blog/%E0%A4%A')
  })
})

describe('normalizeTags & tagToPath & parseTagSlugParam', () => {
  it('handles string, array, empty, and duplicate case-variant tags', () => {
    assert.deepEqual(normalizeTags('ci/cd'), ['ci/cd'])
    assert.deepEqual(normalizeTags(['Linux', ' linux ', '', 'Nuxt']), ['Linux', 'Nuxt'])
    assert.deepEqual(normalizeTags(null), [])
    assert.deepEqual(normalizeTags(undefined), [])
  })

  it('generates canonical lowercase multi-segment tag paths and blocks traversal segments', () => {
    assert.equal(tagToPath('Linux'), '/blog/tags/linux')
    assert.equal(tagToPath('ci/cd'), '/blog/tags/ci/cd')
    assert.equal(tagToPath('前端'), `/blog/tags/${encodeURIComponent('前端')}`)
    assert.equal(tagToPath('../secret'), '/blog/tags/secret')
    assert.equal(tagToPath('..'), '/blog')
  })

  it('parses catch-all tag route params and comma-separated tags', () => {
    assert.deepEqual(parseTagSlugParam(['ci', 'cd']), ['ci/cd'])
    assert.deepEqual(parseTagSlugParam('linux,pxe'), ['linux', 'pxe'])
    assert.deepEqual(parseTagSlugParam([encodeURIComponent('前端')]), ['前端'])
    assert.deepEqual(parseTagSlugParam('%E0%A4%A'), ['%E0%A4%A'])
    assert.deepEqual(parseTagSlugParam(undefined), [])
  })

  it('parses query tag parameters safely', () => {
    assert.deepEqual(parseQueryTags('linux,pxe'), ['linux', 'pxe'])
    assert.deepEqual(parseQueryTags(['linux', 'ci/cd']), ['linux', 'ci/cd'])
    assert.deepEqual(parseQueryTags(undefined), [])
  })
})

describe('parseArticleDate & formatArticleDate & compareArticlesByDateDesc', () => {
  it('parses non-padded dates deterministically in UTC across engines', () => {
    const parsed = parseArticleDate('2020-2-27 23:55:01')
    assert.ok(parsed)
    assert.equal(parsed.toISOString(), '2020-02-27T23:55:01.000Z')
    assert.equal(formatArticleDate('2020-2-27 23:55:01', 'en-US'), 'February 27, 2020')
    assert.equal(formatShortArticleDate('2020-2-27 23:55:01'), '2020-02-27')
    assert.equal(formatShortArticleDate(null), '')
  })

  it('rejects calendar rollovers and invalid time components', () => {
    assert.equal(parseArticleDate('2020-02-30'), null)
    assert.equal(parseArticleDate('2020-02-27 00:60:00'), null)
    assert.equal(parseArticleDate('2020-02-27 24:00:00'), null)
    assert.equal(parseArticleDate('not-a-date'), null)
    assert.equal(formatArticleDate(null), '')
  })

  it('sorts chronologically descending with path tie-breaker for undated posts', () => {
    const sorted = [
      { path: '/blog/feb', date: '2020-2-27 23:55:01' },
      { path: '/blog/b-undated', date: null },
      { path: '/blog/oct', date: '2020-10-18 10:20:43' },
      { path: '/blog/a-undated', date: undefined },
    ].sort(compareArticlesByDateDesc)

    assert.deepEqual(
      sorted.map(item => item.path),
      ['/blog/oct', '/blog/feb', '/blog/a-undated', '/blog/b-undated'],
    )
  })
})

describe('collectUniqueTags & matchesSelectedTags', () => {
  it('deduplicates case-insensitively and sorts alphabetically', () => {
    const unique = collectUniqueTags([
      { tags: ['Nuxt', 'ci/cd'] },
      { tags: ['nuxt', 'Linux'] },
    ])
    assert.deepEqual(unique, ['ci/cd', 'Linux', 'Nuxt'])
  })

  it('matches selected tags case-insensitively', () => {
    assert.equal(matchesSelectedTags(['Linux', 'ci/cd'], ['linux']), true)
    assert.equal(matchesSelectedTags(['Linux', 'ci/cd'], ['linux', 'CI/CD']), true)
    assert.equal(matchesSelectedTags(['Linux'], ['linux', 'nuxt']), false)
    assert.equal(matchesSelectedTags([], []), true)
  })
})
