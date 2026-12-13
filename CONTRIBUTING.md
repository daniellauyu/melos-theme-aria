# Contributing to melos-theme-aria

## Theme Boundaries

1. Keep all Aria-specific layouts, CSS, client scripts, and brand assets inside `melos-theme-aria`.
2. Consume Melos host capabilities only via the public `src/themes/api.ts`, `src/themes/admin-api.ts`, and `src/themes/settings-api.ts` contracts.
3. Keep `--melos-*` CSS custom properties mapped on `:root` so Melos shared components render consistently in light and dark modes.
4. Do not commit personal blog content, private screenshots, or credentials.

## Local Verification

```bash
npm test
```

For full integration with Melos, run `npm test`, `npm run check`, and `npm run build` from the joint workspace root.
