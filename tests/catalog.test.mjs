import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { catalog, categories, filters, filterCatalog } from '../src/components/views/web-portfolio/catalog.js'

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
    for (const key of [...categories,'launch','gallery','quickTest','guide', 'all', 'filterLabel', 'search', 'searchHint', 'clear', 'results', 'empty', 'screenshot', 'workflow', 'evidence', 'limits', 'caseGuide', 'detailsLink', 'catalogNote', ...catalog.flatMap(p => [p.slug,p.slug+'Try',p.slug+'Evidence',p.slug+'Limit'])]) {
      assert.ok(messages.projects[key],locale + ' ' + key)
    }
  }
})

test('all eight tools searchable; category and search combine; accents ignored', () => {
  assert.equal(filterCatalog().length, 8)
  assert.equal(filters.length, 5)
  assert.equal(filterCatalog('all','orbita')[0].slug, 'orbita')
  assert.deepEqual(filterCatalog('backend', 'REST').map(p => p.slug), ['reconix','ruta'])
  assert.equal(filterCatalog('mobile','REST').length, 0)
  assert.equal(filterCatalog('all','\u{1F680}').length, 0)
})
test('each project has a distinct documented case anchor', () => {
  assert.equal(new Set(catalog.map(p => p.guide)).size, 8)
  for (const p of catalog) assert.match(p.guide, /docs\/CASOS\.md#/)
})

test('source preview does not advertise a candidate as a published demo', async () => {
  const { projectLinks, publishedDemo } = await import('../src/components/views/web-portfolio/projectLinks.js');
  const candidate = projectLinks('dot/portfolio-integrated-20261230');
  assert.match(candidate.guide, /blob\/dot\/portfolio-integrated-20261230\/docs\/CASOS\.md$/);
  assert.match(candidate.source('example'), /tree\/dot\/portfolio-integrated-20261230\/example$/);
  assert.equal(candidate.demo('ruta'), publishedDemo + 'lab/ruta/index.html');
  assert.match(projectLinks('../../other').guide, /blob\/main\/docs\/CASOS\.md$/);
});
