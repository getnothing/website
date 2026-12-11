// The getnothing org landing: one home page listing every project with its version, read from the monorepo checkout
// at build time (the Pages workflow rebuilds it daily, so versions follow releases).
import { PROJECTS, type DocsConfig } from "@getnothing/docs";

export default {
  project: "website",
  title: "getnothing",
  tagline:
    "Open-source libraries to go from idea to product: a design system, icons, tooling and agents that know them.",
  repo: "getnothing/website",
  contentDir: false,
  home: {
    projectGrid: true,
    demo: "site/_demo.tsx",
    features: [
      {
        title: "Pick a project",
        description:
          "Each getnothing project has its own colour. Choose one: the page wears it, as that project's site does.",
        icon: "swatches",
      },
      {
        title: "What it is",
        description: "One line on what the project does and the one command that installs it.",
        icon: "terminal-window",
      },
      {
        title: "Contrast, measured",
        description:
          "The ink on each colour is picked for contrast; the WCAG ratio is computed as you switch.",
        icon: "circle-half",
      },
      {
        title: "Its manual",
        description:
          "Every project documents itself with nothing docs: the same manual, page for page.",
        icon: "book-open",
      },
    ],
    specs: [
      { label: "Projects", value: String(PROJECTS.length) },
      {
        label: "Live sites",
        value: String(
          PROJECTS.filter((project) => project.site && project.status === "live").length,
        ),
      },
      { label: "Licence", value: "MIT" },
    ],
    actions: [
      {
        label: "Start with nothing ui",
        href: "https://getnothing.github.io/ui/getting-started/",
        variant: "primary",
      },
      {
        label: "Work on getnothing",
        href: "https://github.com/getnothing/monorepo#readme",
        variant: "secondary",
      },
    ],
  },
  nav: [
    { label: "nothing ui", href: "https://getnothing.github.io/ui/" },
    { label: "GitHub", href: "https://github.com/getnothing" },
  ],
} satisfies DocsConfig;
