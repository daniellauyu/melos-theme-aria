# Aria · 咏叹 (`melos-theme-aria`)

<p><a href="./README.md">🇨🇳 简体中文</a> · 🇺🇸 <strong>English</strong></p>

> Words as song, pages as an aria.

**Aria** is the flagship magazine-style standalone source theme for [Melos](https://github.com/daniellauyu/melos), an AI-native, Markdown-native, database-free open-source blogging system. Built with pure Astro, CSS, and vanilla browser scripts with **zero external runtime dependencies**.

## Story & Naming

- **Melos** (*Greek: μέλος*, melody / song) — *"Life as poetry, words as song."*
- **Aria** (*Italian: aria*, expressive solo piece in opera) — the centerpiece vocal showcase of a musical work.

While Melos ships with minimalist built-in themes (`Ink` and `Minimal`), **Aria** provides a rich, editorial magazine stage for long-form essays, curated topics, moments, and personal expression — combining multi-column layouts, interactive reading tools, and light/dark aesthetics without external bloat.

---

## Highlights

- **Flexible Multi-Column Layouts**: Classic 2-column (default), Magazine 3-column, and Minimal 1-column home presets, plus per-page-type custom left/right sidebars across articles, moments, archives, taxonomies, photos, links, search, and custom pages.
- **14 Draggable Sidebar Widgets & Smart Sticky Rails**: Reorderable via drag handle or keyboard (`ArrowUp`/`ArrowDown`); desktop rails independently dock top/bottom according to rail height and leave the viewport cleanly with the main column.
- **Focused Long-Form Reading**: Reading progress bar, TOC active highlight, Focus Reading Mode (`Esc` to exit), local reading-position resume (up to 20 posts), image lightbox with 2× zoom, collapsible code blocks with full copy, and responsive wide tables.
- **Light / Dark / System Modes & Visual Customization**: Full keyboard-accessible appearance picker (`ArrowUp`/`ArrowDown`/`Home`/`End`/`Escape`/`Tab`), pure-CSS day/night background patterns (including Starry Sky & grid), custom cover banners, and 9:4 author card covers.
- **Configuration Sharing & Live Preview**: 9 organized admin setting tabs (8 custom forms + manifest-driven typography controls), unsaved live preview, and privacy-safe JSON export/import of display-only settings.
- **Native Melos Ecosystem Integration**: Compatible with Melos automatic analytics tracking (home & announcement engagement), randomized admin URLs, offline Markdown diagram & KaTeX math viewports, and static HTML snapshot export.

---

## Compatibility Matrix

| Aria Version | Theme API Version | Compatible Melos Version |
| --- | :---: | --- |
| `0.1.8` | `1` | `>= 0.1.32` (supports independent Admin hot-update) |
| `0.1.7` | `1` | `>= 0.1.22` |
| `0.1.6` | `1` | `>= 0.1.22` |
| `0.1.5` | `1` | `>= 0.1.22` |
| `0.1.4` | `1` | `>= 0.1.22` |
| `0.1.3` | `1` | `>= 0.1.22` |
| `0.1.2` | `1` | `>= 0.1.21` |
| `0.1.1` | `1` | `>= 0.1.20` |
| `0.1.0` | `1` | `>= 0.1.18` |

---

## Installation, Upgrade & Rollback

From your Melos repository root:

```bash
# Install or upgrade from a local Aria checkout
npm run theme:install -- ../melos-theme-aria
npm run check
npm run build
npm start

# Roll back to a previous checkout / tag
npm run theme:install -- /path/to/melos-theme-aria-previous
npm run build

# Uninstall (preserves site.yml themeOptions.aria and falls back to built-in Ink)
npm run theme:remove -- aria
npm run build
```

Switch to **Aria** under **Appearance → Theme Library** in your Melos admin console.

## Local Development & Tests

```bash
# Run Aria standalone test suite (zero dependencies)
npm test

# Watch and sync Aria source into ../melos
npm run dev
```

## Chinese Documentation

See [README.md](./README.md) for the complete Chinese guide and detailed configuration reference.

## License

Licensed under the [MIT License](./LICENSE). Please preserve the copyright and license notice in copies or substantial portions of the software. Attribution to Melos and Aria is appreciated.
