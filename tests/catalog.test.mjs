import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { catalog, categories } from '../src/components/views/web-portfolio/catalog.js'

test('each discipline features two unique projects', () => {
  assert.equal(new Set(catalog.map(p => p.demo)).size, 8)
  for (const area of categories) assert.equal(catalog.filter(p => p.category === area).length, 2)
})
test('demos have images and link directly to project source', () => {
  for (const p of catalog) {
    assert.ok(existsSync('public' + p.image))
    assert.equal(new URL(p.demo).pathname, '/lab/' + p.slug + '/index.html')
    assert.match(p.source, /^https:\/\/github.com\/Lomchas\/portfolio-fullstack-ia\/(blob|tree)\/main\//)
  }
})
test('all locales include project descriptions and labels', async () => {
  for (const locale of ['es','en','pt','zh']) {
    const { default: messages } = await import('../src/i18n/locales/' + locale + '.js')
    for (const key of [...categories,'launch','gallery','quickTest','guide',...catalog.flatMap(p => [p.slug,p.slug+'Try'])]) {
      assert.ok(messages.projects[key],locale + ' ' + key)
    }
  }
})
