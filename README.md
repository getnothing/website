<div align="center">
  <img src=".github/logo.svg" width="96" alt="getnothing website" />
  <h1>getnothing website</h1>
  <p><strong>The getnothing org landing.</strong></p>
  <p>What getnothing is and every project it ships, built with @getnothing/docs.</p>
  <p><a href="https://getnothing.github.io/website/">Website</a> · <a href="https://github.com/getnothing/website/commits/main">Changelog</a></p>

[![License: MIT](https://img.shields.io/badge/license-MIT-44474a)](LICENSE)
[![Built by AI](https://img.shields.io/badge/built%20by-AI%20agents-8ccfe8)](#-built-by-ai)

</div>

<p align="center"><img src=".github/assets/hero.webp" width="860" alt="The getnothing landing: the title, two buttons, and every project as a card with its description, version and repository link, grouped as Libraries and Tools" /></p>

> [!NOTE]
> Live at [getnothing.github.io/website](https://getnothing.github.io/website/), built with
> [@getnothing/docs](https://getnothing.github.io/docs/). The old address, getnothing.github.io/monorepo, redirects here.

## 📖 Table of Contents

- [✨ What it is](#-what-it-is)
- [🛠️ Build from source](#%EF%B8%8F-build-from-source)
- [🤖 Built by AI](#-built-by-ai)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [⭐ Star History](#-star-history)

## ✨ What it is

The front door of [getnothing](https://github.com/getnothing): a hero, then every project (ui, icons, cli, mcp,
config, docs, storybook…) with its one-line description, status, version and links. It is built with
`@getnothing/docs` in home-only mode, so it uses nothing ui and nothing icons like every other getnothing site.

## 🛠️ Build from source

The site is `docs.config.ts` alone. From the monorepo root, with the projects checked out (their versions come from
their `package.json`):

```sh
pnpm install
pnpm --filter @getnothing/docs build
pnpm --filter @getnothing/docs exec nothing-docs dev --root ../../apps/website
pnpm --filter @getnothing/docs exec nothing-docs build --root ../../apps/website --out ../../apps/website/dist/site
```

`.github/workflows/pages.yml` publishes it on every push to `main`, daily (so the listed versions follow releases) and
on demand.

## 🤖 Built by AI

The website is written by AI coding agents ([Claude Code](https://claude.com/claude-code)) directed and reviewed by the
getnothing maintainer. Every change goes through a pull request.

## 🤝 Contributing

Issues and pull requests are welcome; commits follow [gitmoji](https://gitmoji.dev).

## 📄 License

[MIT](LICENSE)

## ⭐ Star History

[![Star History Chart](https://api.star-history.com/svg?repos=getnothing/website&type=Date)](https://star-history.com/#getnothing/website&Date)
