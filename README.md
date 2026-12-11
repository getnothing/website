<div align="center">
  <img src=".github/logo.svg" width="96" alt="getnothing website" />
  <h1>getnothing website</h1>
  <p><strong>The getnothing org landing.</strong></p>
  <p>What getnothing is and every project it ships, built with @getnothing/docs.</p>
  <p><a href="https://getnothing.github.io/website/">Website</a> · <a href="https://getnothing.github.io/website/">Docs</a> · <a href="https://github.com/getnothing/website/commits/main">Changelog</a></p>

[![License: MIT](https://img.shields.io/badge/license-MIT-44474a)](LICENSE)
[![Built by AI](https://img.shields.io/badge/built%20by-AI%20agents-8ccfe8)](#-built-by-ai)

</div>

> [!NOTE]
> In development: the landing moves here from the monorepo once
> [@getnothing/docs](https://github.com/getnothing) ships. Meanwhile it lives at
> [getnothing.github.io/monorepo](https://getnothing.github.io/monorepo/).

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

This repository is the `apps/website` submodule of [getnothing/monorepo](https://github.com/getnothing/monorepo); work
from the monorepo root (Node 26, pnpm 12).

```sh
git clone https://github.com/getnothing/monorepo.git getnothing && cd getnothing
git submodule update --init apps/website
pnpm install
pnpm --filter @getnothing/website build
```

## 🤖 Built by AI

The website is written by AI coding agents ([Claude Code](https://claude.com/claude-code)) directed and reviewed by the
getnothing maintainer. Every change goes through a pull request, tests and CI.

## 🤝 Contributing

Issues and pull requests are welcome; commits follow [gitmoji](https://gitmoji.dev).

## 📄 License

[MIT](LICENSE)

## ⭐ Star History

[![Star History Chart](https://api.star-history.com/svg?repos=getnothing/website&type=Date)](https://star-history.com/#getnothing/website&Date)
