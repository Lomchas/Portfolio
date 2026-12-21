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
    crm + "lib/services/reconix.mjs",
  ],
  [
    "ruta",
    "Ruta",
    "backend",
    "Next.js · REST · Held–Karp",
    crm + "lib/services/ruta.mjs",
  ],
  ["campo", "Campo", "mobile", "PWA · IndexedDB · Camera"],
  ["conteo", "Conteo", "mobile", "PWA · BarcodeDetector · IndexedDB"],
  ["guardia", "Guardia", "automation", "Node.js · CLI · CSV"],
  ["abasto", "Abasto", "automation", "Node.js · CLI · CSV"],
];
export const categories = ["frontend", "backend", "mobile", "automation"];
export const catalog = entries.map(([slug, name, category, stack, path]) => ({
  slug,
  name,
  category,
  stack,
  source:
    (path?.endsWith(".mjs")
      ? repository.replace("/tree/", "/blob/")
      : repository) + (path || crm + "public/lab/" + slug),
  demo: origin + slug + "/index.html",
  image: "/projects/" + slug + ".webp",
}));
