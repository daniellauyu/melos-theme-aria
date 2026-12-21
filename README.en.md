<h1 align="center">Aria · 咏叹</h1>

<p align="center">
  <strong>Words as song, pages as an aria.</strong><br />
  Flagship magazine-style standalone source theme for <a href="https://github.com/daniellauyu/melos">Melos</a> · Zero external runtime dependencies
</p>

<p align="center">
  <a href="./CHANGELOG.md"><img alt="Version v0.1.11" src="./docs/badges/version-en.svg" /></a>
  <img alt="Theme API v1" src="./docs/badges/api.svg" />
  <a href="https://github.com/daniellauyu/melos"><img alt="Melos >= 0.1.32" src="./docs/badges/melos-en.svg" /></a>
  <img alt="Runtime Deps Zero" src="./docs/badges/deps-en.svg" />
  <a href="./LICENSE"><img alt="MIT License" src="./docs/badges/license.svg" /></a>
</p>

<p align="center">
  <a href="./README.md">🇨🇳 简体中文</a> · 🇺🇸 <strong>English</strong>
</p>

<p align="center">
  <a href="#overview">Overview</a> ·
  <a href="#feature-matrix">Features</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="#compatibility-matrix">Compatibility</a> ·
  <a href="#configuration-highlights">Configuration</a> ·
  <a href="#contributing--license">License</a>
</p>

## Overview

- **Melos** (*Greek: μέλος*, melody / song) — *"Life as poetry, words as song."*
- **Aria** (*Italian: aria*, expressive solo piece in opera) — the centerpiece vocal showcase of a musical work.

While Melos ships with minimalist built-in themes (`Ink` and `Minimal`), **Aria** (`melos-theme-aria`) is built with pure Astro, CSS, and vanilla browser scripts with **zero external runtime dependencies**—providing an editorial magazine stage for long-form essays, curated topics, moments, and expressive personal sites.

**Theme Structure & Contract**

| Path | Role | Notes |
| --- | --- | --- |
| `theme.json` | Theme manifest | Declares ID, version, `themeApiVersion: 1`, static assets, and typography schema |
| `src/Shell.astro` | Page shell | Top navigation, left/right sidebars, footer directory, quick tools, and theme picker |
| `src/Home.astro` & `HomeCarousel.astro` | Home layouts & carousel | 2-column, 3-column magazine, and 1-column presets plus featured carousel styles |
| `src/Settings.astro` & `settings.ts` | Admin settings UI | 8 custom setting tabs (9 total with manifest-driven typography controls) |
| `src/presentation.ts` | View adapter | Supplies `views(site)` and `sidebar(...)` presentation rules to Melos core |
| `src/theme.css` & `public/` | Styles & scripts | Theme CSS, `--melos-*` token mapping, light/dark init, reader & sidebar drag scripts |
| `tests/` | Standalone test suite | Zero-dependency Node native `node --test` unit tests |

## Feature Matrix

| Area | Included Features | Notes |
| --- | --- | --- |
| **Multi-Column & Sidebars** | 2-column (default), 3-column magazine, and 1-column home presets; per-page-type custom sidebars; 14 draggable/keyboard-sortable widgets with bidirectional smart sticky rails | Short rails dock at top; tall rails reveal their last card and scroll out cleanly |
| **Focused Long-Form Reading** | Reading progress bar, TOC active highlight, Focus Reading Mode (`Esc` to exit), local reading-position resume (up to 20 posts), 2× lightbox zoom, collapsible code blocks with full copy, wide table scrolling | Distraction-free reading with full keyboard accessibility |
| **Light / Dark & Visuals** | Light / Dark / System picker (`ArrowUp`/`ArrowDown`/`Home`/`End`/`Escape`/`Tab`); pure-CSS day/night background patterns (Starry Sky, grid); 9:4 author card covers | Zero external CSS frameworks or runtime bloat |
| **Community & Showcase** | Featured carousel, multi-tab post feeds (latest/popular/random), 1–9+ moment photo grids, dual creation/visit heatmaps, friend-link marquee, footer directory, and sidebar/feed ad slots | Supports custom HTML links and community widgets |
| **Live Preview & Sharing** | 9 organized admin tabs, unsaved live preview, privacy-safe display-only JSON export/import (up to 16 KB), and one-click reset | Export omits author profile, announcements, and custom CSS |
| **Melos Ecosystem** | Native Melos automatic telemetry (home & announcement engagement), randomized admin URLs, offline Markdown diagram & KaTeX viewports, and static HTML export | Uses only `@melos/*` public theme contracts & `--melos-*` variables |

> **Scope & Boundaries**: Aria depends exclusively on its own source files and Melos's public theme contracts (`@melos/theme`, `@melos/layout`, `@melos/admin`, `@melos/settings`) with zero external runtime dependencies. Because source themes may contain server-side Astro components, only install from trusted sources.

## Quick Start

Choose the installation or development path that matches your setup:

| Goal | Method | Notes |
| --- | --- | --- |
| Upgrade Aria on a live production blog | [3-Second Admin Hot-Update](#1-one-click-admin-hot-update-recommended) | Recommended for Melos `>= 0.1.32` with instant rollback |
| Build an offline package for manual upload | [Offline Release Pack](#2-offline-package-build) | Generates `.tar.gz` + `.sha256` checksum |
| Install, upgrade, or roll back from source | [Source Install Script](#3-source-install-upgrade--rollback) | For local builds or custom container images |
| Customize styles/components or contribute | [Local Dev & Tests](#4-local-development--tests) | Zero-dependency `npm test` + `npm run dev` watch sync |

### 1. One-Click Admin Hot-Update (Recommended)

The official Melos Docker image (`ghcr.io/daniellauyu/melos:latest`) ships with **Aria** built in. On Melos `>= 0.1.32`, open **System → Updates (`/admin/updates`)** to fetch and verify the latest Aria release directly from GitHub—hot-updating `theme.css` and frontend assets in **3 seconds without restarting the container**, with one-click rollback to the bundled version.

> If a release changes server-side templates such as `Shell.astro`, upgrade the Melos core image alongside Aria.

### 2. Offline Package Build

```bash
npm run release:pack
# Outputs dist-release/melos-theme-aria-vX.Y.Z.tar.gz and .sha256 for upload in /admin/updates
```

### 3. Source Install, Upgrade & Rollback

Place `melos` and `melos-theme-aria` side by side, then run from your `melos` repository root:

```bash
# Install or upgrade from a local Aria checkout
npm run theme:install -- ../melos-theme-aria
npm run check && npm run build && npm start

# Roll back to a previous checkout / tag
npm run theme:install -- /path/to/previous-melos-theme-aria
npm run build

# Uninstall (preserves site.yml themeOptions.aria and falls back to built-in Ink)
npm run theme:remove -- aria
npm run build
```

Switch to **Aria** under **Appearance → Theme Library** in your Melos admin console.

### 4. Local Development & Tests

```bash
# Run Aria standalone test suite (zero dependencies, Node 22+)
npm test

# Watch and sync Aria source into sibling ../melos
npm run dev
```

<details>
<summary>Copy for Agent: Validate and build Aria changes against Melos</summary>

```text
Verify the sibling melos-theme-aria and melos repositories:
1. Run npm test inside melos-theme-aria to ensure all standalone theme tests pass;
2. From the melos root, run npm run theme:install -- ../melos-theme-aria && npm run check && npm run build;
3. Report test results and flag any type or build warnings.
```

</details>

## Compatibility Matrix

Theme settings → Sidebar → Comment friend indicator controls the sidebar, comments and replies. Only the avatar corner icon distinguishes homepage links (gold) from inner-page links (green). Choose a text badge (default), avatar corner icon, inline link icon or green avatar outline. This version requires both the new core and rebuilt theme templates.

Current version: `0.1.11` (`themeApiVersion: 1`).

| Aria Version | Theme API Version | Compatible Melos Version |
| --- | :---: | --- |
| `0.1.11` | `1` | `>= 0.1.46` (rebuild with the new templates) |
| `0.1.9` – `0.1.10` | `1` | `>= 0.1.32` (supports independent Admin hot-update) |
| `0.1.7` – `0.1.3` | `1` | `>= 0.1.22` |
| `0.1.2` | `1` | `>= 0.1.21` |
| `0.1.1` | `1` | `>= 0.1.20` |
| `0.1.0` | `1` | `>= 0.1.18` |

## Configuration Highlights

- **Home Layout & Author Card**: Choose Classic 2-column, Magazine 3-column, or Minimal 1-column under **Theme Settings → Aria → Sidebar & Author**. Author covers crop centered at 9:4 (900 × 400 recommended).
- **Inner Banners & Search**: Configure section banners (recommended 2000 × 176 with core artwork centered within 880px) under **Page Titles & Layout**, and customize search placeholders, trending tags, and auto-compressed WebP artwork under **Search**.
- **Config Export/Import**: Export or import display-only JSON settings (up to 16 KB) under **Advanced** without exposing personal profile details, announcements, or custom CSS.

<!-- no-claude-policy:start -->
## No Claude Policy

**Contribution & Usage Notice**

The maintainers explicitly oppose Anthropic and its affiliates crawling, indexing, or exploiting this theme repository. Please do not use Anthropic's Claude services (including Claude Code, the Claude API, or proxies) when contributing code, documentation, issues, or pull requests, and do not submit repository contents to those services.

**Automated Access Opt-Out**

The maintainers explicitly opt out of crawling, indexing, model training, evaluation, or retrieval by Anthropic and its automated agents (including but not limited to `ClaudeBot`, `Claude-SearchBot`, `Claude-User`, `Claude-Web`, `anthropic-ai`, and `Claude-Agent`).

> This notice states the project's contribution rules and the maintainers' preferences regarding Anthropic / Claude. It does not amend the existing MIT License in [LICENSE](./LICENSE).
<!-- no-claude-policy:end -->

## Contributing & License

Issues and Pull Requests are welcome via [GitHub Issues](https://github.com/daniellauyu/melos-theme-aria/issues). See [CONTRIBUTING.md](./CONTRIBUTING.md), [SECURITY.md](./SECURITY.md), and [CHANGELOG.md](./CHANGELOG.md).

Licensed under the [MIT License](./LICENSE). Please preserve the copyright and license notice in copies or substantial portions of the software; attribution to Melos and Aria is appreciated. Menu and comment environment icons use Melos's built-in [Font Awesome Free](https://docs.fontawesome.com/web/setup/packages/) icon set.
