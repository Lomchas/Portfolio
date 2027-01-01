<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useI18n } from "../../../composables/useI18n";
import { catalog, filters, filterCatalog } from "./catalog";
import { links, publishedDemo, projectRepository, connectedGuide } from "./projectLinks.js";
import { docsReady, documentationLink } from "../ai-integrations/opportunity.js";
const showDocs=docsReady(import.meta.env);
const { t } = useI18n();
const route = useRoute(), router = useRouter();
const focused = computed(() => catalog.find(p => p.slug === route.query.project));
const current = computed(() => focused.value?.category || (filters.includes(route.query.area) ? route.query.area : "all"));
const search = computed(() => typeof route.query.q === "string" ? route.query.q.slice(0, 100) : "");
const selection = computed(() => focused.value ? [focused.value] : filterCatalog(current.value, search.value));
const selectedTitle = computed(() => focused.value?.name || t("projects.gallery"));
function updateQuery(patch) {
  return router.replace({ query: { ...route.query, ...patch } });
}
function choose(area) {
  updateQuery({ area: area === "all" ? undefined : area, project: undefined });
}
function selectProject(project) {
  router.push({ path: "/web-portfolio", query: { area: project.category, project: project.slug } });
}
function searchProjects(query) {
  updateQuery({ q: query || undefined, project: undefined });
}
function clear() {
  updateQuery({ area: undefined, q: undefined, project: undefined });
}
</script>

<template>
  <section class="work-gallery" aria-labelledby="gallery-title">
    <div class="intro">
      <div><h1 id="gallery-title">{{ selectedTitle }}</h1>
      <p class="intro-note">{{ t("projects.catalogNote") }}</p></div>
      <router-link to="/cv">{{ t("cv.title") }} ↗</router-link>
    </div>
    <section class="connected-guide" aria-labelledby="connected-guide-title">
      <div>
        <p class="guide-tag">{{ t("projects.connectedGuideVersion") }}</p>
        <h2 id="connected-guide-title">{{ t("projects.connectedGuideTitle") }}</h2>
        <p class="guide-description">{{ t("projects.connectedGuideDescription") }}</p>
      </div>
      <a class="guide-cta" :href="connectedGuide" target="_blank" rel="noopener noreferrer">{{ t("projects.connectedGuideAction") }} ↗</a>
    </section>
    <div class="filters" role="group" :aria-label="t('projects.filterLabel')">
      <button v-for="key in filters" :key="key" :aria-pressed="key === current" @click="choose(key)">
        {{ t("projects." + key) }}
      </button>
    </div>
    <div class="search">
      <label for="project-search">{{ t("projects.search") }}</label>
      <input id="project-search" type="search" maxlength="100" :value="search" :placeholder="t('projects.searchHint')" @input="searchProjects($event.target.value)" />
      <button type="button" @click="clear">{{ t("projects.clear") }}</button>
    </div>
    <p role="status" class="result-count">{{ t("projects.results", { count: selection.length }) }}</p>
    <div v-if="!selection.length" class="empty">
      <p>{{ t("projects.empty") }}</p>
      <button type="button" @click="clear">{{ t("projects.clear") }}</button>
    </div>
    <div class="cards" :class="{ 'single': focused }">
      <article v-for="project in selection" :key="project.slug" :aria-labelledby="'title-'+project.slug">
        <a class="shot" target="_blank" rel="noopener noreferrer" :href="project.demo" :aria-label="t('projects.launch') + ' · ' + project.name + ' ↗'">
          <img :src="project.image" width="820" height="490" :alt="project.name + ' — ' + t('projects.screenshot')" loading="lazy" />
        </a>
        <div class="copy">
          <small>{{ t("projects." + project.category) }} · {{ project.stack }}</small>
          <h2 :id="'title-'+project.slug">{{ project.name }}</h2>
          <p>{{ t("projects." + project.slug) }}</p>
          <details :open="!!focused">
            <summary>{{ t("projects.quickTest") }}</summary>
            <dl class="case-details">
              <dt>{{ t("projects.workflow") }}</dt>
              <dd>{{ t("projects." + project.slug + "Try") }}</dd>
              <dt>{{ t("projects.evidence") }}</dt>
              <dd>{{ t("projects." + project.slug + "Evidence") }}</dd>
              <dt>{{ t("projects.limits") }}</dt>
              <dd>{{ t("projects." + project.slug + "Limit") }}</dd>
            </dl>
          </details>
          <div class="actions">
            <a target="_blank" rel="noopener noreferrer" :href="project.demo" :aria-label="t('projects.launch') + ' · ' + project.name + ' ↗'">{{ t("projects.launch") }} ↗</a>
            <a target="_blank" rel="noopener noreferrer" :href="project.source" :aria-label="'GitHub · ' + project.name + ' ↗'">GitHub ↗</a>
            <a target="_blank" rel="noopener noreferrer" :href="project.guide" :aria-label="t('projects.caseGuide') + ' · ' + project.name + ' ↗'">{{ t("projects.caseGuide") }} ↗</a>
            <a v-if="showDocs" :href="documentationLink(project.slug)" target="_blank" rel="noopener noreferrer">{{ t("projects.documentation") }} ↗</a>
            <button v-if="!focused" :aria-label="t('projects.detailsLink') + ' · ' + project.name" @click="selectProject(project)">{{ t("projects.detailsLink") }}</button>
            <button v-else @click="clear">{{ t("projects.all") }}</button>
          </div>
        </div>
      </article>
    </div>
    <div class="more">
      <a :href="links.guide" target="_blank" rel="noopener noreferrer">{{ t("projects.guide") }} ↗</a>
      <a :href="publishedDemo" target="_blank" rel="noopener noreferrer">CRM · Next.js ↗</a>
      <a :href="projectRepository" target="_blank" rel="noopener noreferrer">portfolio-fullstack-ia ↗</a>
    </div>
  </section>
</template>
<style scoped lang="scss">
@use "./styles/webPortfolio.scss";
</style>
