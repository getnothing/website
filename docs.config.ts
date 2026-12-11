// The getnothing org landing: one home page listing every project with its version, read from the monorepo checkout
// at build time (the Pages workflow rebuilds it daily, so versions follow releases).
import type { DocsConfig } from '@getnothing/docs';

export default {
  project: 'website',
  title: 'getnothing',
  tagline: 'Open-source libraries to go from idea to product: a design system, icons, tooling and agents that know them.',
  repo: 'getnothing/website',
  contentDir: false,
  home: {
    projectGrid: true,
    actions: [
      { label: 'Start with nothing ui', href: 'https://getnothing.github.io/ui/getting-started/', variant: 'primary' },
      { label: 'Work on getnothing', href: 'https://github.com/getnothing/monorepo#readme', variant: 'secondary' },
    ],
  },
  nav: [
    { label: 'nothing ui', href: 'https://getnothing.github.io/ui/' },
    { label: 'GitHub', href: 'https://github.com/getnothing' },
  ],
} satisfies DocsConfig;
