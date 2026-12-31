/** Keep published demos and GitHub references separate. A source-preview
 * build can point at a candidate branch without changing the public demo. */
export const projectRepository = "https://github.com/Lomchas/portfolio-fullstack-ia";
export const publishedDemo = "https://portfolio-fullstack-ia.vercel.app/";
export const connectedGuide = publishedDemo + "lab/operaciones/index.html";
export function projectLinks(ref = "main") {
  // Ref is build configuration, never a route query or user input.
  const safeRef = typeof ref === "string" && /^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(ref) && !ref.includes("..") && !ref.endsWith("/") ? ref : "main";
  return {
    source: path => projectRepository + "/tree/" + safeRef + "/" + path,
    guide: projectRepository + "/blob/" + safeRef + "/docs/CASOS.md",
    demo: slug => publishedDemo + "lab/" + slug + "/index.html",
  };
}
export const links = projectLinks(import.meta.env?.VITE_PORTFOLIO_SOURCE_REF);
