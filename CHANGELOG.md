# Changelog

All notable changes to `melos-theme-aria` will be documented in this file.

## Unreleased

- Track home-page engagement and announcement impressions, clicks, and reading time with Melos analytics.

- Use the current Melos admin entry for the signed-in writing shortcut, theme settings links, and branding uploads.

## [0.1.0] - Unreleased

### Added
- Standalone Melos source theme package (`theme.json`, `themeApiVersion: 1`, `melosVersion.min: 0.1.18`).
- Home layout presets: Classic 2-column, Magazine 3-column, and Minimal 1-column.
- Independent left/right sidebar drag-and-keyboard editor and per-page-type sidebar layouts.
- Bidirectional sticky sidebar tracking and article TOC sticky highlight.
- Light/dark appearance mode picker with full keyboard support (`ArrowUp`/`ArrowDown`/`Home`/`End`/`Escape`/`Tab` focusout).
- Generic `--melos-*` CSS custom property mapping on `:root` for Melos shared components.
- Configuration JSON export/import and unsaved live preview support.
- Standalone Node test suite (15 tests).
