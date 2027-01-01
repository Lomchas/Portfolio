import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {calculateOpportunity,defaultEstimate,diagnose,defaultDiagnostic,questions,draftLink,publicEmail,commercialMode,docsReady,documentationLink,siteOrigin,buildSummary} from "../src/components/views/ai-integrations/opportunity.js";
import {modeCopy,commercialCopy} from "../src/components/views/ai-integrations/commercialCopy.js";
const base={mode:"team",volume:300,people:7,current:8,low:6.4,base:4.8,high:3.2,cost:25000};
const approx=(a,b)=>assert.ok(Math.abs(a-b)<0.00001,`${a} ≠ ${b}`);
test("one team volume, no multiplier, monthly effort and three editable scenario values",()=>{
 const r=calculateOpportunity(base);assert.equal(r.ok,true);assert.equal(r.teamVolume,300);approx(r.currentHours,40);
 for(const [key,hours,value] of [["low",8,200000],["base",16,400000],["high",24,600000]]){
  approx(r.scenarios[key].capacityHours,hours);approx(r.scenarios[key].value,value);
 }
 const person=calculateOpportunity({...base,mode:"person",volume:150,people:2});
 approx(person.currentHours,r.currentHours);assert.equal(person.teamVolume,300);
 assert.deepEqual(person.scenarios,r.scenarios);
});
test("blank cost stays unavailable, zero volume/cost, slower revised process and invalid values behave explicitly",()=>{
 const noCost=calculateOpportunity({...base,cost:""});assert.equal(noCost.currentValue,null);assert.equal(noCost.scenarios.base.value,null);
 assert.equal(calculateOpportunity({...base,cost:0}).currentValue,0);
 const zero=calculateOpportunity({...base,volume:0});assert.equal(zero.currentHours,0);assert.equal(zero.scenarios.low.capacityHours,0);
 const slower=calculateOpportunity({...base,low:12,base:10,high:8});approx(slower.scenarios.base.capacityHours,-10);
 for(const patch of [{volume:""},{volume:-1},{volume:1.2},{volume:1000001},{current:0},{current:Infinity},{low:-1},{cost:-1},{cost:"NaN"},{mode:"person",people:0},{mode:"person",people:1.5},{mode:"person",people:""},{mode:"person",volume:1000000,people:2},{mode:"unknown"},{low:1,base:3},{high:10}]){
  assert.equal(calculateOpportunity({...base,...patch}).ok,false);
 }
 assert.ok(calculateOpportunity(defaultEstimate()).ok);
});
test("diagnostic requires all whitelisted options and differentiates human review",()=>{
 const answers=defaultDiagnostic();assert.equal(diagnose(answers),null);
 const yes={area:"finance",system:"spreadsheet",frequency:"daily",priority:"time",review:"always"};
 assert.equal(diagnose(yes).next,"pilot");assert.equal(diagnose({...yes,review:"unknown"}).next,"map");assert.equal(diagnose({...yes,frequency:"irregular"}).next,"map");
 assert.equal(diagnose({...yes,area:"private@example.com"}),null);
 assert.equal(diagnose({...yes,system:""}),null);
 assert.deepEqual(yes,{area:"finance",system:"spreadsheet",frequency:"daily",priority:"time",review:"always"});
});
test("commercial mode is explicit; draft handoff never sends and destination cannot be replaced",()=>{
 for(const env of [{},{MODE:"production",VITE_COMMERCIAL_MODE:"true"},{MODE:"commercial"},{MODE:"commercial",VITE_COMMERCIAL_MODE:"TRUE"}])assert.equal(commercialMode(env),false);
 const commercial={MODE:"commercial",VITE_COMMERCIAL_MODE:"true"};
 assert.equal(commercialMode(commercial),true);
 assert.equal(siteOrigin({}),"https://portfolio-daniellosada.vercel.app");assert.equal(siteOrigin(commercial),null);
 assert.equal(siteOrigin({...commercial,VITE_SITE_ORIGIN:"https://candidate.vercel.app"}),null);
 for(const origin of ["https://vercel.app","https://127.0.0.1","https://10.0.0.1","https://private.local","https://localhost"])assert.equal(siteOrigin({...commercial,VITE_SITE_ORIGIN:origin}),null);
 assert.equal(siteOrigin({...commercial,VITE_SITE_ORIGIN:"https://example.netlify.app"}),"https://example.netlify.app");
 assert.equal(draftLink("Subject","Summary"),null);
 const uri=draftLink("Consulta","Área=finanzas & revisión",{confirmed:true,to:"unknown@example.invalid"});
 assert.equal(uri.split("?")[0],"mailto:"+publicEmail);
 const params=new URLSearchParams(uri.split("?")[1]);assert.equal(params.get("body"),"Área=finanzas & revisión");
 assert.equal(draftLink("bad\nsubject","Body",{confirmed:true}),null);
 assert.equal(docsReady({}),true);assert.equal(docsReady({VITE_SUITE_DOCS_READY:"true"}),true);assert.equal(docsReady({VITE_SUITE_DOCS_READY:"false"}),false);
 assert.equal(documentationLink("norte"),"https://portfolio-fullstack-ia.vercel.app/lab/documentacion/norte.html");assert.equal(documentationLink("../x"),null);
});
test("four complete locale dictionaries and neutral educational mode; commercial CTA gated and legacy POST blocked",()=>{
 const required=Object.keys(commercialCopy.es).sort();
 for(const lang of ["es","en","pt","zh"]){
  const commercial=modeCopy(lang,true),educational=modeCopy(lang,false);
  assert.deepEqual(Object.keys(commercial).sort(),required);
  assert.deepEqual(Object.keys(educational).sort(),required);
  assert.notEqual(educational.hero,commercial.hero);assert.notEqual(educational.contactTitle,commercial.contactTitle);
  assert.notEqual(educational.prepare,commercial.prepare);
  for(const [key,values] of Object.entries(questions))for(const value of values)assert.ok(commercial.options[key][value],lang+" "+key+" "+value);
 }
 const app=readFileSync("src/components/views/ai-integrations/AiIntegrations.vue","utf8");
 assert.match(app,/v-if="isCommercial".*to="\/contact-me"/);assert.match(app,/isCommercial\?draftLink/);assert.match(app,/v-if="uri"/);
 assert.match(app,/new Blob\(\[draft.value\],\{type:"text\/plain;charset=utf-8"\}\)/);
 assert.match(app,/a.download="evaluacion-automatizacion.txt"/);
 assert.doesNotMatch(app,/fetch\(|localStorage|sessionStorage|axios|postSendEmail/);
 const contact=readFileSync("src/components/views/contact-me/ContactMe.vue","utf8");
 assert.match(contact,/v-if="isCommercial" class="contact-form-panel"/);
 assert.match(contact,/if \(isCommercial \|\| loadingForm.value\) return/);
 assert.doesNotMatch(readFileSync("index.html","utf8"),/"@type": "Service"|save hours of work every week/);
 assert.ok(existsSync("public/_redirects")&&existsSync("public/_headers"));
});

test("local summary is reproducible, opt-in for numbers, rejects unlisted answers and excludes extra personal fields",()=>{
 const c=modeCopy("es",false),a={area:"finance",system:"spreadsheet",frequency:"daily",priority:"time",review:"always",email:"private@example.invalid"};
 const model={...base,customer:"private-customer"};
 const plain=buildSummary({copy:c,answers:a,estimate:model});
 assert.match(plain,/Finanzas y cartera/);assert.doesNotMatch(plain,/volumen total|private/);
 const withModel=buildSummary({copy:c,answers:a,estimate:model,includeEstimate:true,format:n=>String(+Number(n).toFixed(2))});
 assert.match(withModel,/volumen total 300; horas actuales 40; capacidad base 16 h/);
 for(const name of [c.current,c.low,c.base,c.high])assert.ok(withModel.includes(name));
 assert.equal(withModel.split(c.draftSummary).length,2);
 assert.doesNotMatch(withModel,/private@example|private-customer/);
 const invalid=buildSummary({copy:c,answers:{...a,area:"private@example.invalid"},estimate:base});
 assert.doesNotMatch(invalid,/private/);
});
