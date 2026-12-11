// The getnothing org landing: one home page listing every project with its version, read from the monorepo checkout
// at build time (the Pages workflow rebuilds it daily, so versions follow releases).
import { PROJECTS, type DocsConfig } from "@getnothing/docs";

/** The English list with another language's words, item by item, in the same order. */
function translate<T extends object>(items: T[], words: Array<Partial<T>>): T[] {
  return items.map((item, index) => ({ ...item, ...words[index] }));
}

const actions = [
  {
    label: "Start with nothing ui",
    href: "https://ui.getnothing.dev/getting-started/",
    variant: "primary" as const,
  },
  {
    label: "Work on getnothing",
    href: "https://github.com/getnothing/monorepo#readme",
    variant: "secondary" as const,
  },
];

const features = [
  {
    title: "Pick a project",
    description:
      "Each getnothing project has its own colour. Choose one: the page wears it, as that project's site does.",
    icon: "swatches" as const,
  },
  {
    title: "What it is",
    description: "One line on what the project does and the one command that installs it.",
    icon: "terminal-window" as const,
  },
  {
    title: "Contrast, measured",
    description:
      "The ink on each colour is picked for contrast; the WCAG ratio is computed as you switch.",
    icon: "circle-half" as const,
  },
  {
    title: "Its manual",
    description:
      "Every project documents itself with nothing docs: the same manual, page for page.",
    icon: "book-open" as const,
  },
];

const specs = [
  { label: "Projects", value: String(PROJECTS.length) },
  {
    label: "Live sites",
    value: String(
      PROJECTS.filter((project) => project.site && project.status === "live").length,
    ),
  },
  { label: "Licence", value: "MIT" },
];

const nav = [
  { label: "nothing ui", href: "https://ui.getnothing.dev/" },
  { label: "GitHub", href: "https://github.com/getnothing" },
];

export default {
  project: "website",
  title: "getnothing",
  tagline:
    "Open-source libraries to go from idea to product: a design system, icons, tooling and agents that know them.",
  seo: {
    title: "getnothing — open-source libraries from idea to product",
  },
  repo: "getnothing/website",
  contentDir: false,
  home: {
    projectGrid: true,
    demo: "site/_demo.tsx",
    features,
    specs,
    actions,
  },
  nav,
  locales: ["en", "fr", "es"],
  translations: {
    fr: {
      tagline:
        "Des bibliothèques open source pour passer de l’idée au produit : un design system, des icônes, des outils et des agents qui les connaissent.",
      seo: {
        title: "getnothing — bibliothèques open source, de l’idée au produit",
      },
      nav: translate(nav, [{ href: "https://ui.getnothing.dev/fr/" }, {}]),
      home: {
        actions: translate(actions, [
          { label: "Commencer avec nothing ui", href: "https://ui.getnothing.dev/fr/getting-started/" },
          { label: "Contribuer à getnothing" },
        ]),
        features: translate(features, [
          {
            title: "Choisissez un projet",
            description:
              "Chaque projet getnothing a sa couleur. Choisissez-en un : la page la porte, comme le site de ce projet.",
          },
          {
            title: "Ce qu’il fait",
            description: "Une ligne sur ce que fait le projet et la commande qui l’installe.",
          },
          {
            title: "Le contraste, mesuré",
            description:
              "L’encre sur chaque couleur est choisie pour le contraste ; le ratio WCAG est calculé à chaque changement.",
          },
          {
            title: "Son manuel",
            description:
              "Chaque projet se documente avec nothing docs : le même manuel, page pour page.",
          },
        ]),
        specs: translate(specs, [{ label: "Projets" }, { label: "Sites en ligne" }, { label: "Licence" }]),
      },
    },
    es: {
      tagline:
        "Bibliotecas de código abierto para pasar de la idea al producto: un sistema de diseño, iconos, herramientas y agentes que los conocen.",
      seo: {
        title: "getnothing — código abierto, de la idea al producto",
      },
      nav: translate(nav, [{ href: "https://ui.getnothing.dev/es/" }, {}]),
      home: {
        actions: translate(actions, [
          { label: "Empezar con nothing ui", href: "https://ui.getnothing.dev/es/getting-started/" },
          { label: "Contribuir a getnothing" },
        ]),
        features: translate(features, [
          {
            title: "Elige un proyecto",
            description:
              "Cada proyecto getnothing tiene su color. Elige uno: la página se viste con él, como el sitio de ese proyecto.",
          },
          {
            title: "Qué es",
            description: "Una línea sobre lo que hace el proyecto y el comando que lo instala.",
          },
          {
            title: "Contraste medido",
            description:
              "La tinta sobre cada color se elige por contraste; la relación WCAG se calcula al cambiar.",
          },
          {
            title: "Su manual",
            description:
              "Cada proyecto se documenta con nothing docs: el mismo manual, página a página.",
          },
        ]),
        specs: translate(specs, [{ label: "Proyectos" }, { label: "Sitios publicados" }, { label: "Licencia" }]),
      },
    },
  },
} satisfies DocsConfig;
