# melos-theme-aria (Aria)

Aria is a magazine-style flagship source theme for [Melos](https://github.com/daniellauyu/melos), featuring 1/2/3-column home layouts, per-page-type left/right sidebars, light/dark modes, focus reading mode, activity heatmaps, and zero external runtime dependencies.

## Compatibility Matrix

| Aria Version | Theme API Version | Compatible Melos Version |
| --- | :---: | --- |
| `0.1.6` | `1` | `>= 0.1.22` |
| `0.1.5` | `1` | `>= 0.1.22` |
| `0.1.4` | `1` | `>= 0.1.22` |
| `0.1.3` | `1` | `>= 0.1.22` |
| `0.1.2` | `1` | `>= 0.1.21` |
| `0.1.1` | `1` | `>= 0.1.20` |
| `0.1.0` | `1` | `>= 0.1.18` |

## Installation & Upgrade

From your Melos repository root:

```bash
# Install or upgrade from a local Aria checkout
node scripts/install-theme.mjs ../melos-theme-aria

# Roll back to a previous checkout / tag
node scripts/install-theme.mjs /path/to/melos-theme-aria-v0.1.0

# Uninstall (preserves site.yml themeOptions.aria and falls back to built-in Ink)
node scripts/install-theme.mjs --remove aria
```

After installing or upgrading, rebuild Melos (`npm run build`) and switch to **Aria** under **Theme settings** in the Melos admin console. If your Melos installation uses a generated admin URL, open the URL saved during setup.

## Local Joint Development & Tests

```bash
# Run Aria standalone tests
npm test

# From the joint workspace root
npm run dev
```

## Configuration Sharing

Aria supports exporting and importing display-only JSON settings under **Theme settings → Aria → Advanced settings** (colors, layout presets, appearance toggles, and typography values — excluding personal data and secrets).

## Chinese Documentation

See [README.md](./README.md) for the full Chinese documentation.

## License

Licensed under the [MIT License](./LICENSE). Please preserve the copyright and license notice in copies or substantial portions of the software. Attribution to Melos and Aria is appreciated.
