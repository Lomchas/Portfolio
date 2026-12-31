/* Optional local browser smoke test. Requires Playwright and Chromium installed.
   Run after npm run build; does not call external services. */
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)('playwright')
import { spawn } from 'node:child_process'
import assert from 'node:assert/strict'

const origin = 'http://127.0.0.1:4179'
const server = spawn('npm', ['run','preview','--','--host','127.0.0.1','--port','4179','--strictPort'], {stdio:'ignore'})
let browser
try {
  for (let i = 0; i < 50; i++) {
    try { if ((await fetch(origin)).ok) break } catch {}
    if (i === 49) throw new Error('Preview server did not start')
    await new Promise(r => setTimeout(r,100))
  }
  browser = await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH ? {executablePath: process.env.CHROMIUM_PATH}: {}), args:['--no-sandbox']})
  const page = await browser.newPage({viewport:{width:390,height:844}})
  await page.route('**/*', r => r.request().url().startsWith(origin) ? r.continue() : r.abort())
  await page.goto(origin+'/web-portfolio')
  await page.locator('.work-gallery article').first().waitFor()
  assert.equal(await page.locator('.work-gallery article').count(),8)
  await page.getByRole('button',{name:'Backend',exact:true}).click()
  await page.waitForURL(/area=backend/)
  assert.equal(await page.locator('.work-gallery article').count(),2)
  await page.getByLabel('Buscar por tecnología o nombre').fill('Reconix')
  await page.waitForURL(/q=Reconix/)
  assert.equal(await page.locator('.work-gallery article').count(),1)
  await page.getByRole('button',{name:'Ficha individual · Reconix'}).click()
  await page.waitForURL(/project=reconix/)
  assert.equal(await page.locator('h1').filter({hasText:'Reconix'}).count(),1)
  assert.ok(await page.locator('.case-details').isVisible())
  assert.ok(await page.locator('details').getAttribute('open') !== null)
  await page.reload()
  await page.locator('#title-reconix').waitFor()
  assert.equal(await page.locator('.work-gallery article').count(),1)
  const width=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth, client:document.documentElement.clientWidth}))
  assert.ok(width.scroll <= width.client+1, JSON.stringify(width))
  await page.goto(origin+'/web-portfolio?area=mobile')
  await page.locator('#title-campo').waitFor()
  assert.equal(await page.locator('.work-gallery article').count(),2)
  assert.equal(await page.locator('.work-gallery [href="/cv"]').count(),1)
  console.log('PASS: catalog, filters, search, deep links, reload, mobile overflow and CV navigation')
} finally {
  await browser?.close()
  server.kill('SIGTERM')
}
