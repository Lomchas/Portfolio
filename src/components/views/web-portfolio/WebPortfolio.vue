<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useI18n } from "../../../composables/useI18n";
import { catalog, categories } from "./catalog";
const { t } = useI18n();
const route = useRoute(),
  router = useRouter();
const current = computed(() =>
  categories.includes(route.query.area) ? route.query.area : "frontend",
);
const selection = computed(() =>
  catalog.filter((project) => project.category === current.value),
);
function choose(area) {
  if (area !== current.value)
    router.replace({ query: { ...route.query, area } });
}
</script>

<template>
  <section class="work-gallery">
    <div class="intro">
      <h1>{{ t("projects.gallery") }}</h1>
      <router-link to="/cv">{{ t("cv.title") }} ↗</router-link>
    </div>
    <div class="filters" role="group" :aria-label="t('projects.gallery')">
      <button
        v-for="key in categories"
        :key="key"
        :aria-pressed="key === current"
        @click="choose(key)"
      >
        {{ t("projects." + key) }}
      </button>
    </div>
    <div class="cards" aria-live="polite">
      <article v-for="project in selection" :key="project.slug">
        <a
          class="shot"
          target="_blank"
          rel="noopener noreferrer"
          :href="project.demo"
          ><img
            :src="project.image"
            width="820"
            height="490"
            :alt="project.name"
        /></a>
        <div class="copy">
          <small>{{ project.stack }}</small>
          <h2>{{ project.name }}</h2>
          <p>{{ t("projects." + project.slug) }}</p>
          <details>
            <summary>{{ t("projects.quickTest") }}</summary>
            <p>{{ t("projects." + project.slug + "Try") }}</p>
          </details>
          <div class="actions">
            <a target="_blank" rel="noopener noreferrer" :href="project.demo"
              >{{ t("projects.launch") }} ↗</a
            >
            <a target="_blank" rel="noopener noreferrer" :href="project.source"
              >GitHub ↗</a
            >
          </div>
        </div>
      </article>
    </div>
    <div class="more">
      <a href="https://github.com/Lomchas/portfolio-fullstack-ia/blob/main/docs/CASOS.md" target="_blank" rel="noopener noreferrer">{{ t("projects.guide") }} ↗</a>
      <a
        href="https://portfolio-fullstack-ia.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        >CRM · Next.js ↗</a
      >
      <a
        href="https://github.com/Lomchas/portfolio-fullstack-ia"
        target="_blank"
        rel="noopener noreferrer"
        >portfolio-fullstack-ia ↗</a
      >
    </div>
  </section>
</template>
<style scoped lang="scss">
@use "./styles/webPortfolio.scss";
</style>
