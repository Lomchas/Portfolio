// Optional real headless-browser smoke. Install Playwright and supply CHROMIUM_PATH if needed.
// Run both built variants first: npm run build && npm run build:commercial.
import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
const {chromium}=createRequire(import.meta.url)("playwright");
const inputs=["area","system","frequency","priority","review"];
const choices=["finance","spreadsheet","daily","time","always"];
const variants=[{folder:"dist",port:4178,commercial:false},{folder:"dist-commercial",port:4179,commercial:true}];
const children=variants.map(v=>spawn(process.execPath,["node_modules/vite/bin/vite.js","preview","--host","127.0.0.1","--port",String(v.port),"--outDir",v.folder,"--strictPort"],{stdio:"ignore"}));
const wait=async url=>{for(let i=0;i<40;i++){try{if((await fetch(url)).ok)return;}catch{}await new Promise(r=>setTimeout(r,200));}throw Error("Preview unavailable "+url);};
let browser;
try{
 for(const v of variants)await wait("http://127.0.0.1:"+v.port);
 browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:["--no-sandbox","--disable-dev-shm-usage"]});
 for(const v of variants){
  const base="http://127.0.0.1:"+v.port;
  for(const viewport of [{width:1366,height:900},{width:390,height:844}]){
   const page=await browser.newPage({viewport,acceptDownloads:true});
   const errors=[],posts=[];
   page.on("pageerror",e=>errors.push(e.message));
   // Isolate the existing profile backend and fonts: test hub on first-load offline dependency.
   await page.route("**/*",async route=>{
     if(route.request().method()==="POST")posts.push(route.request().url());
     return route.request().url().startsWith(base+"/")?route.continue():route.abort();
   });
   await page.goto(base+"/ai-integrations");
   const hub=page.locator(".commercial-hub");
   await hub.locator("h1").waitFor();
   assert.match(await hub.locator("h1").innerText(),v.commercial?/Recupera horas/:/Explora oportunidades/);
   for(const [i,k] of inputs.entries())await page.locator("#q-"+k).selectOption(choices[i]);
   await page.getByRole("button",{name:"Ver recomendación"}).click();
   assert.match(await page.locator(".diagnostic-result").innerText(),/Candidato para un piloto/);
   for(const [id,value] of [["volume","300"],["minutes-current","8"],["minutes-low","6.4"],["minutes-base","4.8"],["minutes-high","3.2"],["hourly-cost","25000"]])await page.locator("#"+id).fill(value);
   assert.match(await page.locator(".metrics").innerText(),/40 h/);
   assert.match(await page.locator("tbody tr.base").innerText(),/16/);
   await page.getByRole("checkbox",{name:v.commercial?"Incluir estimación ilustrativa en el borrador":"Incluir estimación ilustrativa en el resumen"}).check();
   await page.getByRole("button",{name:v.commercial?"Preparar borrador (no enviar)":"Preparar resumen local"}).click();
   assert.match(await page.locator(".draft-panel pre").innerText(),/capacidad base 16 h/);
   assert.equal(await hub.locator("a[href^='mailto:']").count(),v.commercial?1:0);
   if(v.commercial)assert.match(await hub.locator("a[href^='mailto:']").getAttribute("href"),/^mailto:daniellosada17@gmail\.com\?/);
   const download=page.waitForEvent("download");await page.getByRole("button",{name:"Descargar TXT"}).click();
   const saved=await download;assert.equal(saved.suggestedFilename(),"evaluacion-automatizacion.txt");
   assert.match(readFileSync(await saved.path(),"utf8"),/capacidad base 16 h/);
   const metrics=await page.evaluate(()=>({outer:document.documentElement.scrollWidth,width:innerWidth}));
   assert.ok(metrics.outer<=metrics.width+2,JSON.stringify(metrics));
   assert.equal(posts.length,0);assert.deepEqual(errors,[]);
   if(process.env.SCREENSHOT_DIR)await page.screenshot({path:process.env.SCREENSHOT_DIR+"/"+v.folder+"-"+viewport.width+".png",fullPage:true});
   await page.getByRole("button",{name:"Reiniciar evaluación y cálculo"}).click();assert.equal(await page.locator(".draft-panel").count(),0);
   await page.goto(base+"/contact-me");await page.locator(".container-contactMe").waitFor();
   assert.equal(await page.locator("form.form-contactMe").count(),v.commercial?0:1);
   assert.equal(posts.length,0);
   console.log("PASS",v.folder,viewport.width,"assessment/calculation/draft/download/reset/contact gate/no overflow");
   await page.close();
  }
 }
} finally {if(browser)await browser.close();for(const p of children)p.kill();}
