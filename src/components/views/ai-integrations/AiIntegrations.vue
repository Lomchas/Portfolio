<script setup>
import { computed, reactive, ref, watch } from "vue";
import { useI18n } from "../../../composables/useI18n";
import { modeCopy } from "./commercialCopy.js";
import { areas, questions, defaultDiagnostic, defaultEstimate, diagnose, calculateOpportunity, draftLink, commercialMode, docsReady, docsBase, documentationLink, buildSummary } from "./opportunity.js";

const { locale }=useI18n();
const isCommercial=commercialMode(import.meta.env);
const showDocs=docsReady(import.meta.env);
const c=computed(()=>modeCopy(locale.value,isCommercial));
const caseBase="https://portfolio-fullstack-ia.vercel.app/lab/operaciones/index.html";
const caseModules=[["campo","guardia","conteo","norte","abasto"],["crm","reconix","caja"],["crm","orbita","ruta"]];
const symbols=["01","02","03","04","05","06"];
const diagnostic=reactive(defaultDiagnostic()), estimate=reactive(defaultEstimate());
const result=computed(()=>diagnose(diagnostic)), calculated=computed(()=>calculateOpportunity(estimate));
const requested=ref(false), includeEstimate=ref(false), draft=ref(""), copyStatus=ref("");
const qKeys=Object.keys(questions), scenarioKeys=["low","base","high"];
const label=(key,value)=>c.value.options[key][value];
const format=n=>new Intl.NumberFormat(locale.value,{maximumFractionDigits:2}).format(n);
const money=n=>n===null?c.value.nCost:new Intl.NumberFormat(locale.value,{style:"currency",currency:"COP",maximumFractionDigits:0,currencyDisplay:"code"}).format(n);
const recommendation=computed(()=>result.value?c.value.diagnosticNext[result.value.next]:"");
const uri=computed(()=>isCommercial?draftLink(c.value.draftSubject,draft.value,{confirmed:!!draft.value}):null);
function prepare(){
 draft.value=buildSummary({copy:c.value,answers:diagnostic,estimate,includeEstimate:includeEstimate.value,commercial:isCommercial,format});
 copyStatus.value="";
}
function reset(){
 Object.assign(diagnostic,defaultDiagnostic());Object.assign(estimate,defaultEstimate());requested.value=false;includeEstimate.value=false;draft.value="";copyStatus.value="";
}
watch([diagnostic,estimate,includeEstimate,locale],()=>{draft.value="";copyStatus.value="";},{deep:true});
function downloadSummary(){
 if(!draft.value)return;
 const url=URL.createObjectURL(new Blob([draft.value],{type:"text/plain;charset=utf-8"}));
 const a=document.createElement("a");
 a.href=url;a.download="evaluacion-automatizacion.txt";a.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
async function copyDraft(){
 try{await navigator.clipboard.writeText(draft.value);copyStatus.value=c.value.copied;}
 catch{copyStatus.value=c.value.copyFail;}
}
</script>

<template>
  <main class="commercial-hub" aria-labelledby="commercial-title">
    <section class="hub-hero">
      <div>
        <p class="eyebrow"><span class="pulse" aria-hidden="true"></span>{{ c.nav }}</p>
        <h1 id="commercial-title">{{ c.hero }}</h1>
        <p class="lead">{{ c.lead }}</p>
        <div class="actions">
          <a class="hub-primary" href="#diagnostico">{{ c.primary }} <span aria-hidden="true">↓</span></a>
          <a class="hub-secondary" href="#demostraciones">{{ c.secondary }} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <aside class="hero-diagram" :aria-label="c.heroNote">
        <div class="diagram-top"><span class="diagram-label">01 — 03</span><span class="diagram-signal" aria-hidden="true"></span></div>
        <div class="diagram-step" v-for="(step,i) in c.steps" :key="i">
          <span class="diagram-no" aria-hidden="true">{{ String(i+1).padStart(2,"0") }}</span>
          <strong>{{ step[0].split(" · ").at(-1) }}</strong>
        </div>
        <p class="diagram-note">{{ c.heroNote }}</p>
        <ul class="chips"><li v-for="tag in c.heroTags" :key="tag">{{ tag }}</li></ul>
      </aside>
    </section>

    <section class="hub-section" aria-labelledby="work-title">
      <div class="section-heading"><div><p class="eyebrow">01 / {{ c.nav }}</p><h2 id="work-title">{{ c.workTitle }}</h2><p>{{ c.workLead }}</p></div></div>
      <div class="service-grid">
        <article v-for="(key,i) in areas" :key="key" class="service">
          <span class="service-number" aria-hidden="true">{{ symbols[i] }}</span>
          <h3>{{ c.offers[key][0] }}</h3><p>{{ c.offers[key][1] }}</p><p class="service-detail">{{ c.offers[key][2] }}</p>
        </article>
      </div>
    </section>

    <section class="hub-section" id="diagnostico" aria-labelledby="diagnostic-title">
      <div class="section-heading"><div><p class="eyebrow">02 / {{ c.diagnosticTitle }}</p><h2 id="diagnostic-title">{{ c.diagnosticTitle }}</h2><p>{{ c.diagnosticLead }}</p></div></div>
      <div class="interactive-card">
        <form @submit.prevent="requested=true" class="diagnostic-form">
          <div v-for="(key,i) in qKeys" :key="key" class="field">
            <label :for="'q-'+key"><span class="field-number">{{ i+1 }}</span>{{ c.questionLabels[key] }}</label>
            <select :id="'q-'+key" v-model="diagnostic[key]">
              <option value="">{{ c.choose }}</option><option v-for="value in questions[key]" :key="value" :value="value">{{ label(key,value) }}</option>
            </select>
          </div>
          <button class="hub-primary" type="submit">{{ c.getResult }}</button>
        </form>
        <aside class="diagnostic-result" aria-live="polite">
          <p class="eyebrow">{{ c.recommendation }}</p>
          <template v-if="requested && result">
            <h3>{{ c.offers[result.area][0] }}</h3><p>{{ recommendation }}</p>
            <p class="service-detail">{{ c.offers[result.area][2] }}</p>
            <a class="hub-secondary" href="#calculadora">{{ c.calcTitle }} ↓</a>
          </template>
          <p v-else>{{ c.missing }}</p>
          <p class="privacy">{{ c.diagnosticPrivacy }}</p>
        </aside>
      </div>
    </section>

    <section class="hub-section" id="calculadora" aria-labelledby="calc-title">
      <div class="section-heading"><div><p class="eyebrow">03 / {{ c.calcTitle }}</p><h2 id="calc-title">{{ c.calcTitle }}</h2><p>{{ c.calcLead }}</p></div></div>
      <div class="calculator-card">
        <fieldset class="calc-fields">
          <legend>{{ c.mode }}</legend>
          <div class="mode-options">
            <label><input type="radio" v-model="estimate.mode" value="team">{{ c.team }}</label>
            <label><input type="radio" v-model="estimate.mode" value="person">{{ c.person }}</label>
          </div>
          <div class="numeric-grid">
            <div class="field"><label for="volume">{{ estimate.mode==="team"?c.volumeTeam:c.volumePerson }}</label><input id="volume" v-model.number="estimate.volume" type="number" min="0" max="1000000" step="1"></div>
            <div v-if="estimate.mode==='person'" class="field"><label for="people">{{ c.people }}</label><input id="people" v-model.number="estimate.people" type="number" min="1" max="1000" step="1"></div>
            <div class="field"><label for="minutes-current">{{ c.current }}</label><input id="minutes-current" v-model.number="estimate.current" type="number" min="0.1" max="1440" step="any"></div>
            <div v-for="key in scenarioKeys" :key="key" class="field"><label :for="'minutes-'+key">{{ c[key] }}</label><input :id="'minutes-'+key" v-model.number="estimate[key]" type="number" min="0" max="1440" step="any"></div>
            <div class="field"><label for="hourly-cost">{{ c.cost }}</label><input id="hourly-cost" v-model.number="estimate.cost" type="number" min="0" max="10000000" step="any" placeholder="—"></div>
          </div>
          <p class="privacy">{{ c.calcHint }}</p>
        </fieldset>
        <div class="calc-results" aria-live="polite" aria-atomic="true">
          <template v-if="calculated.ok">
            <dl class="metrics">
              <div><dt>{{ c.calcBasis }}</dt><dd>{{ format(calculated.teamVolume) }}</dd></div>
              <div><dt>{{ c.baseline }}</dt><dd>{{ format(calculated.currentHours) }} h</dd></div>
              <div><dt>{{ c.range }}</dt><dd>{{ format(calculated.scenarios.low.capacityHours) }}–{{ format(calculated.scenarios.high.capacityHours) }} h</dd></div>
              <div v-if="calculated.cost !== null"><dt>{{ c.currentValue }}</dt><dd>{{ money(calculated.currentValue) }}</dd></div>
            </dl>
            <div class="table-viewport" tabindex="0" :aria-label="c.scenario">
              <table>
                <thead><tr><th scope="col">{{ c.scenario }}</th><th scope="col">{{ c.revised }}</th><th scope="col">{{ c.capacity }}</th><th scope="col">{{ c.value }}</th></tr></thead>
                <tbody><tr v-for="key in scenarioKeys" :key="key" :class="{base:key==='base'}">
                  <th scope="row">{{ c.scenarioLabels[key] }}</th><td>{{ format(calculated.scenarios[key].revisedHours) }}</td><td>{{ format(calculated.scenarios[key].capacityHours) }}</td><td>{{ money(calculated.scenarios[key].value) }}</td>
                </tr></tbody>
              </table>
            </div>
          </template>
          <p v-else class="field-error" role="alert">{{ c.calcErrors[calculated.error] }}</p>
          <p class="privacy formula">{{ c.calcFormula }}</p><p class="privacy">{{ c.calcDisclaimer }}</p>
        </div>
      </div>
    </section>

    <section class="hub-section" aria-labelledby="steps-title">
      <div class="section-heading"><div><p class="eyebrow">04 / {{ c.nav }}</p><h2 id="steps-title">{{ c.stepsTitle }}</h2><p>{{ c.stepsLead }}</p></div></div>
      <div class="delivery-grid"><article v-for="step in c.steps" :key="step[0]" class="delivery"><h3>{{ step[0] }}</h3><p>{{ step[1] }}</p></article></div>
    </section>

    <section class="hub-section" id="demostraciones" aria-labelledby="proof-title">
      <div class="section-heading"><div><p class="eyebrow">05 / {{ c.proofTitle }}</p><h2 id="proof-title">{{ c.proofTitle }}</h2><p>{{ c.proofLead }}</p></div></div>
      <div class="proof-grid">
        <article v-for="(item,i) in c.proof" :key="item[2]" class="proof"><p class="eyebrow">V6 · 0{{ i+1 }}</p><h3>{{ item[0] }}</h3><p>{{ item[1] }}</p>
          <a :href="caseBase+'#'+item[2]" target="_blank" rel="noopener noreferrer" class="hub-secondary">{{ c.openCase }} ↗</a>
          <ul v-if="showDocs" class="doc-links" :aria-label="c.docsNote"><li v-for="slug in caseModules[i]" :key="slug"><a :href="documentationLink(slug)" target="_blank" rel="noopener noreferrer">{{ slug }} ↗</a></li></ul>
        </article>
      </div>
      <div class="actions"><a class="hub-secondary" :href="caseBase" target="_blank" rel="noopener noreferrer">{{ c.cases }} ↗</a><a v-if="showDocs" class="hub-secondary" :href="docsBase+'index.html'" target="_blank" rel="noopener noreferrer">{{ c.docs }} ↗</a><a v-if="showDocs" class="hub-secondary" :href="documentationLink('piloto-empresarial')" target="_blank" rel="noopener noreferrer">{{ c.pilotDoc }} ↗</a><router-link class="hub-secondary" to="/web-portfolio">{{ c.folio }} ↗</router-link></div>
    </section>

    <section class="hub-section summary" id="resumen" aria-labelledby="contact-title">
      <p class="eyebrow">06 / {{ c.nav }}</p><h2 id="contact-title">{{ c.contactTitle }}</h2><p>{{ c.contactLead }}</p>
      <label class="checkbox"><input type="checkbox" v-model="includeEstimate" :disabled="!calculated.ok">{{ c.include }}</label>
      <div class="actions"><button class="hub-primary" type="button" @click="prepare">{{ c.prepare }}</button><button type="button" class="hub-secondary" @click="reset">{{ c.clear }}</button></div>
      <div v-if="draft" class="draft-panel" aria-live="polite"><p>{{ c.draftReady }}</p><pre tabindex="0">{{ draft }}</pre><div class="actions"><button @click="copyDraft" type="button" class="hub-secondary">{{ c.copy }}</button><button @click="downloadSummary" type="button" class="hub-secondary">{{ c.download }}</button><a v-if="uri" class="hub-primary" :href="uri">{{ c.openDraft }} ↗</a></div><p role="status" class="privacy">{{ copyStatus }}</p></div>
      <router-link v-if="isCommercial" class="hub-secondary" to="/contact-me">{{ c.contactRoute }} ↗</router-link>
      <p class="privacy">{{ c.readPrivacy }}</p>
    </section>
  </main>
</template>
<style scoped lang="scss">
@use "./commercial.scss";
</style>
