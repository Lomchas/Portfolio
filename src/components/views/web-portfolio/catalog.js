const repository =
  "https://github.com/Lomchas/portfolio-fullstack-ia/tree/main/";
const origin = "https://portfolio-fullstack-ia.vercel.app/lab/";
const crm = "frontend_projects/01-crm-ventas-ia/";
const entries = [
  [
    "norte",
    "Norte",
    "frontend",
    "Vue 3 · TypeScript · Vite",
    "frontend_projects/02-norte",
  ],
  ["orbita", "Órbita", "frontend", "JavaScript · DAG · CSV"],
  [
    "reconix",
    "Reconix",
    "backend",
    "Next.js · REST · Node.js",
  ],
  [
    "ruta",
    "Ruta",
    "backend",
    "Next.js · REST · Held–Karp",
  ],
  ["campo", "Campo", "mobile", "PWA · IndexedDB · Camera"],
  ["conteo", "Conteo", "mobile", "PWA · BarcodeDetector · IndexedDB"],
  ["guardia", "Guardia", "automation", "Node.js · CLI · CSV"],
  ["abasto", "Abasto", "automation", "Node.js · CLI · CSV"],
];
export const categories = ["frontend", "backend", "mobile", "automation"];
export const filters = ["all", ...categories];
const guide = "https://github.com/Lomchas/portfolio-fullstack-ia/blob/main/docs/CASOS.md";
const anchors = ["1-norte--cubrir-faltantes-sin-comprar", "2-órbita--evitar-una-doble-asignación", "3-reconix--investigar-un-cobro-duplicado", "4-ruta--entregar-una-hoja-de-despacho", "5-campo--verificar-una-corrección-en-recepción", "6-conteo--auditar-existencias-sin-sesgar-el-conteo", "7-guardia--entregar-un-turno-sin-duplicar-incidentes", "8-abasto--comprar-con-presupuesto-limitado"];
export const catalog = entries.map(([slug, name, category, stack, path], index) => ({
  slug,
  name,
  category,
  stack,
  source: repository + (path || crm + "public/lab/" + slug),
  demo: origin + slug + "/index.html",
  guide: guide + "#" + encodeURIComponent(anchors[index]),
  image: "/projects/" + slug + ".webp",
}));

export function filterCatalog(area = "all", query = "") {
  const search = String(query).normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
  return catalog.filter((project) =>
    (area === "all" || project.category === area) &&
    [project.name, project.slug, project.category, project.stack]
      .some((value) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().includes(search)),
  );
}
