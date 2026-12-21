# Changelog

All notable changes to `melos-theme-aria` will be documented in this file.

## [Unreleased]

- Added a `No Claude / 禁止使用 Claude` contribution notice and automated-access opt-out to both Chinese and English READMEs without amending the existing MIT License.
- Share the friend indicator setting across recent comments, comments and replies. The avatar corner icon is gold for homepage links and green for inner-page links. Requires the matching core and rebuilt templates.

## [0.1.11] - 2026-12-19

### Added

- Allow a friend badge, avatar corner icon, inline link icon or green avatar outline in recent comments. Keep the existing text badge by default and preserve level and custom badges.
- Respect the friend badge switch, leave non-friends and full comment threads unchanged, and support light and dark modes. Requires Melos 0.1.46 and rebuilt server templates. A CSS-only update cannot add the setting.

## [0.1.10] - 2026-12-19

### Fixed

- Keep friend and level badges on the same line as the nickname in the recent comments sidebar. Long names now truncate with an ellipsis before the badges wrap.
- Align the date below the nickname and center the 32 px avatar across both rows so single- and double-badge entries have consistent spacing.
- This change only affects theme CSS. Install it through the Aria updater without restarting Melos or rebuilding the container.

## [0.1.9] - 2026-12-19

### Fixed

- Check for an existing GitHub Release before publishing. Create a new release with the archive and checksum, or replace those assets with `gh release upload --clobber` on a rerun.
- Include both READMEs, badges, changelog, contribution guide and security policy in the archive. Test the generated tarball against local links in both languages.

### Changed

- Redesigned Chinese and English READMEs with self-hosted flat SVG badges, an in-page TOC, theme structure & contract table, feature matrix with clear scope boundaries, intent-based Quick Start routing table, and copy-for-Agent validation prompts.

## [0.1.7] - 2026-12-14

### Changed

- Rewrote Chinese and English READMEs with the Aria naming story, slogan, structured feature overview, and updated compatibility matrix.

## [0.1.6] - 2026-12-14

### Fixed

- Skipped code-block toolbar wrapping on `[data-melos-diagram]` blocks so Markdown diagrams render cleanly inside Melos's interactive viewport.

## [0.1.5] - 2026-12-14

### Changed

- Linked footer `Melos` and `Aria` attributions to their GitHub repositories.

## [0.1.4] - 2026-12-14

### Added

- Added MIT `LICENSE` and standalone repository metadata.

### Fixed

- Raised `melosVersion.min` in `theme.json` to `0.1.22` to match required host APIs.
- Guarded `aria-theme.js` focus-mode keydown and URL parsing, added `noopener noreferrer` on external links, and fixed surrogate-pair avatar initials in `FooterDirectory.astro`.
- Resolved test asset paths via `import.meta.url` so `node --test` works from any working directory.

## [0.1.3] - 2026-12-14

### Added

- Track home-page engagement and announcement impressions, clicks, and reading time with Melos analytics.

## [0.1.2] - 2026-12-13

### Changed

- Use the current Melos admin entry for the signed-in writing shortcut, theme settings links, and branding uploads.

## [0.1.1] - 2026-12-13

### Added

- Pure-CSS starry-sky light/dark background pattern.

## [0.1.0] - 2026-12-13

### Added
- Standalone Melos source theme package (`theme.json`, `themeApiVersion: 1`, `melosVersion.min: 0.1.18`).
- Home layout presets: Classic 2-column, Magazine 3-column, and Minimal 1-column.
- Independent left/right sidebar drag-and-keyboard editor and per-page-type sidebar layouts.
- Bidirectional sticky sidebar tracking and article TOC sticky highlight.
- Light/dark appearance mode picker with full keyboard support (`ArrowUp`/`ArrowDown`/`Home`/`End`/`Escape`/`Tab` focusout).
- Generic `--melos-*` CSS custom property mapping on `:root` for Melos shared components.
- Configuration JSON export/import and unsaved live preview support.
- Standalone Node test suite (16 tests).
