import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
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
    for (const key of [...categories,'launch','gallery','quickTest','guide', 'all', 'filterLabel', 'search', 'searchHint', 'clear', 'results', 'empty', 'screenshot', 'workflow', 'evidence', 'limits', 'caseGuide', 'detailsLink', 'catalogNote', 'connectedGuideTitle', 'connectedGuideVersion', 'connectedGuideDescription', 'connectedGuideAction', ...catalog.flatMap(p => [p.slug,p.slug+'Try',p.slug+'Evidence',p.slug+'Limit'])]) {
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
test('each project links to its exact published guide heading', () => {
  assert.equal(new Set(catalog.map(p => p.guide)).size, 8)
  const published = {
    norte: '1-norte--cubrir-faltantes-sin-comprar',
    orbita: '2-órbita--resolver-cruces-de-agenda',
    reconix: '3-reconix--investigar-un-cobro-duplicado',
    ruta: '4-ruta--preparar-despacho',
    campo: '5-campo--verificar-recepción-offline',
    conteo: '6-conteo--auditar-existencias-sin-sesgo',
    guardia: '7-guardia--entregar-turno',
    abasto: '8-abasto--reponer-con-presupuesto-limitado'
  }
  for (const p of catalog) {
    const url = new URL(p.guide)
    assert.equal(url.pathname, '/Lomchas/portfolio-fullstack-ia/blob/main/docs/CASOS.md')
    assert.equal(decodeURIComponent(url.hash.slice(1)), published[p.slug])
  }
})

test('source preview does not advertise a candidate as a published demo', async () => {
  const { projectLinks, publishedDemo } = await import('../src/components/views/web-portfolio/projectLinks.js');
  const candidate = projectLinks('dot/portfolio-integrated-20261230');
  assert.match(candidate.guide, /blob\/dot\/portfolio-integrated-20261230\/docs\/CASOS\.md$/);
  assert.match(candidate.source('example'), /tree\/dot\/portfolio-integrated-20261230\/example$/);
  assert.equal(candidate.demo('ruta'), publishedDemo + 'lab/ruta/index.html');
  assert.match(projectLinks('../../other').guide, /blob\/main\/docs\/CASOS\.md$/);
});

test('connected guide points to coordinated V6 publication, without changing the eight cards or CV', async () => {
  const { connectedGuide } = await import('../src/components/views/web-portfolio/projectLinks.js')
  assert.equal(connectedGuide,'https://portfolio-fullstack-ia.vercel.app/lab/operaciones/index.html')
  assert.equal(catalog.length,8)
  assert.ok(!catalog.some(p=>p.demo===connectedGuide))
  const vue=readFileSync('src/components/views/web-portfolio/WebPortfolio.vue','utf8')
  assert.match(vue, /:href="connectedGuide"/)
  assert.match(vue, /aria-labelledby="connected-guide-title"/)
  assert.match(vue, /<router-link to="\/cv">/)
})
